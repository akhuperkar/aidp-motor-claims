#!/usr/bin/env python3
"""Build the reproducible local claims medallion, model and dashboard payload."""

import argparse
from collections import Counter, defaultdict
import csv
from dataclasses import dataclass
from datetime import datetime, timedelta
from hashlib import sha256
import json
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory

from claims_fixture import (
    AS_OF, CONTACT_FILE, EVENT_FILE, HERO_CLAIM_ID, HOLDOUT_START, POLICY_FILE, PORTFOLIO,
    SCORE_HOURS, SEED, SOURCE_SCHEMAS, TARGET_DAYS, generate_source, utc_text, write_csv,
)
from risk_model import FEATURE_COLUMNS, RANKING_COLUMNS, evaluate


GOLD_COLUMNS = (
    "claim_id", "policy_id", "branch", "product", "coverage", "policy_channel", "as_of",
    "intimated_at", "score_at", "due_at", "closed_at", "status", *FEATURE_COLUMNS,
    "repair_estimate_pending_as_of", "contacts_as_of", "target_matured", "breached_target",
    "model_cohort", "score", "risk_band",
)
EVENT_EVIDENCE = {
    "INTIMATED": "Motor own-damage claim registered in Fast Track.",
    "DOCUMENT_PENDING": "Garage repair estimate recorded as outstanding.",
    "DOCUMENT_RECEIVED": "Garage repair estimate recorded as received.",
    "CLOSED": "Claims desk recorded the case as closed.",
}


def parse_utc(value):
    timestamp = datetime.fromisoformat(value)
    if timestamp.utcoffset() != timedelta(0):
        raise ValueError(f"Timestamp must be UTC: {value}")
    return timestamp


def read_source(directory, name):
    with (directory / name).open(newline="", encoding="utf-8") as stream:
        reader = csv.DictReader(stream)
        if tuple(reader.fieldnames or ()) != SOURCE_SCHEMAS[name]:
            raise ValueError(f"Unexpected columns in {name}: {reader.fieldnames}")
        rows = list(reader)
    if any(None in row or any(value is None or not value.strip() for value in row.values()) for row in rows):
        raise ValueError(f"Missing or extra fields in {name}.")
    return rows


def index_by_id(rows, key):
    unique, repeats = {}, []
    for row in rows:
        record_id = row[key]
        if record_id not in unique:
            unique[record_id] = row
        elif unique[record_id] == row:
            repeats.append(row)
        else:
            raise ValueError(f"Conflicting records for {key}={record_id}.")
    return unique, repeats


def transform_silver(raw):
    events, repeated_events = index_by_id(raw[EVENT_FILE], "event_id")
    contacts, repeated_contacts = index_by_id(raw[CONTACT_FILE], "interaction_id")
    policies, repeated_policies = index_by_id(raw[POLICY_FILE], "policy_id")
    if repeated_contacts or repeated_policies:
        raise ValueError("Contact interaction IDs and policy snapshot IDs must each be unique.")

    anchors = {event["claim_id"] for event in events.values() if event["event_type"] == "INTIMATED"}
    orphaned = [row for row in contacts.values() if row["claim_id"] not in anchors]
    for row in orphaned:
        del contacts[row["interaction_id"]]
    accepted = {EVENT_FILE: list(events.values()), CONTACT_FILE: list(contacts.values()),
                POLICY_FILE: list(policies.values())}
    quarantine = [(EVENT_FILE, row["event_id"], row["claim_id"], "DUPLICATE_EVENT_ID") for row in repeated_events]
    quarantine += [(CONTACT_FILE, row["interaction_id"], row["claim_id"], "MISSING_CLAIM_ANCHOR")
                   for row in orphaned]
    return accepted, quarantine


def estimate_pending(events):
    state = False
    for _, event in events:
        if event["event_type"] in ("DOCUMENT_PENDING", "DOCUMENT_RECEIVED"):
            state = event["event_type"] == "DOCUMENT_PENDING"
    return state


@dataclass(frozen=True)
class Claim:
    claim_id: str
    policy_id: str
    branch: str
    product: str
    coverage: str
    policy_channel: str
    intimated_at: datetime
    score_at: datetime
    due_at: datetime
    closed_at: datetime | None
    events: list
    contacts: list
    features: tuple[int, int, int] | None

    @property
    def breached_target(self):
        if self.due_at > AS_OF:
            return None
        return int(self.closed_at is None or self.closed_at > self.due_at)

    @property
    def cohort(self):
        if self.features is None:
            return "ineligible"
        if self.breached_target is None:
            return "immature"
        if self.due_at <= HOLDOUT_START:
            return "train"
        if self.intimated_at >= HOLDOUT_START:
            return "holdout"
        return "maturity_gap"


def derive_claims(silver):
    events_by_claim, contacts_by_claim = defaultdict(list), defaultdict(list)
    policies = {row["policy_id"]: row for row in silver[POLICY_FILE]}
    for row in silver[EVENT_FILE]:
        if row["event_type"] not in EVENT_EVIDENCE:
            raise ValueError(f"Unknown Fast Track event type: {row['event_type']}")
        events_by_claim[row["claim_id"]].append((parse_utc(row["event_at"]), row))
    for row in silver[CONTACT_FILE]:
        contacts_by_claim[row["claim_id"]].append((parse_utc(row["contact_at"]), row))

    claims = []
    for claim_id, all_events in sorted(events_by_claim.items()):
        all_events.sort(key=lambda pair: (pair[0], pair[1]["event_id"]))
        anchors = [(at, event) for at, event in all_events if event["event_type"] == "INTIMATED"]
        if len(anchors) != 1:
            raise ValueError(f"Expected one Fast Track intake anchor for {claim_id}.")
        intake_event_at, intake = anchors[0]
        start = parse_utc(intake["intimated_at"])
        policy = policies.get(intake["policy_id"])
        if intake_event_at != start or policy is None or any(
            at < start or (event["policy_id"], event["branch"], parse_utc(event["intimated_at"]))
            != (intake["policy_id"], intake["branch"], start) for at, event in all_events
        ):
            raise ValueError(f"Inconsistent intake metadata or policy join for {claim_id}.")
        if start > AS_OF:
            continue

        events = [(at, row) for at, row in all_events if at <= AS_OF]
        contacts = sorted(((at, row) for at, row in contacts_by_claim[claim_id] if at <= AS_OF),
                          key=lambda pair: (pair[0], pair[1]["interaction_id"]))
        if contacts and contacts[0][0] < start:
            raise ValueError(f"Genesys contact precedes intake for {claim_id}.")
        closure_times = [at for at, event in events if event["event_type"] == "CLOSED"]
        if len(closure_times) > 1:
            raise ValueError(f"Multiple closure events for {claim_id}.")
        closed_at = closure_times[0] if closure_times else None
        score_at = start + timedelta(hours=SCORE_HOURS)
        due_at = start + timedelta(days=TARGET_DAYS)
        features = None
        if score_at <= AS_OF and (closed_at is None or closed_at > score_at):
            early_events = [(at, event) for at, event in events if at <= score_at]
            early_contacts = [contact for at, contact in contacts if at <= score_at]
            features = (int(estimate_pending(early_events)), len(early_contacts),
                        sum(contact["reason"] == "STATUS_UPDATE" for contact in early_contacts))

        claims.append(Claim(claim_id, intake["policy_id"], intake["branch"], policy["product"], policy["coverage"],
                            policy["channel"], start, score_at, due_at, closed_at, events, contacts, features))
    return claims


def claim_band(claim, score, score_threshold):
    if claim.closed_at is not None:
        return "Closed"
    if claim.due_at <= AS_OF:
        return "Overdue"
    if score is None:
        return "Pending score"
    return "At risk" if score >= score_threshold else "Standard"


def gold_row(claim, score, score_threshold):
    return (claim.claim_id, claim.policy_id, claim.branch, claim.product, claim.coverage, claim.policy_channel,
            utc_text(AS_OF), utc_text(claim.intimated_at), utc_text(claim.score_at), utc_text(claim.due_at),
            None if claim.closed_at is None else utc_text(claim.closed_at),
            "OPEN" if claim.closed_at is None else "CLOSED", *(claim.features or (None, None, None)),
            int(estimate_pending(claim.events)), len(claim.contacts), int(claim.due_at <= AS_OF),
            claim.breached_target, claim.cohort, score, claim_band(claim, score, score_threshold))


def review_claim(claim, score, score_threshold):
    evidence = [(at, "Fast Track", event["event_id"], EVENT_EVIDENCE[event["event_type"]])
                for at, event in claim.events]
    evidence += [(at, "Genesys", contact["interaction_id"], contact["summary"])
                 for at, contact in claim.contacts]
    pending = estimate_pending(claim.events)
    band = claim_band(claim, score, score_threshold)
    if pending:
        action = "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review."
    elif band in ("At risk", "Overdue"):
        action = "Confirm the claim owner and next repair milestone, then draft a customer status update for review."
    elif band == "Pending score":
        action = "Complete the intake checklist before the 48-hour scoring checkpoint."
    else:
        action = "Continue the standard own-damage review and confirm the next service milestone."

    return {
        "id": claim.claim_id, "policyId": claim.policy_id, "branch": claim.branch, "product": claim.product,
        "ageDays": round((AS_OF - claim.intimated_at).total_seconds() / 86400, 2),
        "score": score, "band": band, "dueAt": utc_text(claim.due_at), "scoreAt": utc_text(claim.score_at),
        "docPending": pending, "docPending48h": None if claim.features is None else bool(claim.features[0]),
        "contacts48h": None if claim.features is None else claim.features[1], "contactsToDate": len(claim.contacts),
        "evidence": [{"at": utc_text(at), "source": source, "id": record_id, "description": message,
                      "after48h": at > claim.score_at} for at, source, record_id, message in sorted(evidence)],
        "recommendedAction": action, "processStatus": "OPEN",
    }


def queue_kpis(open_queue):
    bands = Counter(row["band"] for row in open_queue)
    return {"open": len(open_queue), "atRisk": bands["At risk"], "overdue": bands["Overdue"],
            "repeatContacts": sum(row["contactsToDate"] >= 2 for row in open_queue)}


def eda_segments(claims):
    counts = Counter()
    breaches = Counter()
    for claim in claims:
        if claim.features is not None and claim.breached_target is not None:
            pending, contacts, _ = claim.features
            key = (bool(pending), contacts >= 2)
            counts[key] += 1
            breaches[key] += claim.breached_target

    labels = ((True, True, "Estimate pending · 2+ contacts"), (True, False, "Estimate pending · 0–1 contacts"),
              (False, True, "Estimate on file · 2+ contacts"), (False, False, "Estimate on file · 0–1 contacts"))
    segments = []
    for pending, repeat, label in labels:
        count = counts[pending, repeat]
        breach_count = breaches[pending, repeat]
        segments.append({"label": label, "count": count, "breachCount": breach_count,
                         "rate": breach_count / count if count else 0.0})
    return segments


def model_evidence(claims, report):
    """Summarize the time split and fitted coefficients for the offline Model evidence view."""
    groups = defaultdict(list)
    for claim in claims:
        groups[claim.cohort].append(claim)
    cohorts = {}
    for key in ("train", "maturity_gap", "holdout"):
        group = groups[key]
        dates = [claim.intimated_at.date().isoformat() for claim in group]
        cohorts[key] = {
            "start": min(dates, default=None), "end": max(dates, default=None), "count": len(group),
            "late": sum(claim.breached_target for claim in group),
        }
    features = [
        {"name": name, "weight": weight}
        for name, weight in zip(report["features"], report["fit"]["standardizedCoefficients"], strict=True)
    ]
    hero = next((claim for claim in claims if claim.claim_id == HERO_CLAIM_ID), None)
    return {
        "cohorts": cohorts,
        "unscored": len(groups["ineligible"]),
        "awaitingOutcome": len(groups["immature"]),
        "heroStatusRequests": (hero.features[FEATURE_COLUMNS.index("status_chasers_48h")]
                               if hero and hero.features else None),
        "features": sorted(features, key=lambda item: abs(item["weight"]), reverse=True),
    }


def write_json(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False, allow_nan=False) + "\n", encoding="utf-8")


def prepare(staging, output, reuse_source):
    data = staging / "data"
    if reuse_source:
        (data / "source").mkdir(parents=True)
        for name in SOURCE_SCHEMAS:
            shutil.copyfile(output / "data" / "source" / name, data / "source" / name)
    else:
        generate_source(data / "source")
    shutil.copytree(data / "source", data / "bronze")
    raw = {name: read_source(data / "bronze", name) for name in SOURCE_SCHEMAS}
    silver, quarantine = transform_silver(raw)
    claims = derive_claims(silver)
    scores, model, model_report, rankings = evaluate(claims)
    score_threshold = model["scoreThreshold"]
    open_queue = [review_claim(claim, scores.get(claim.claim_id), score_threshold)
                  for claim in claims if claim.closed_at is None]
    kpis = queue_kpis(open_queue) | {"totalClaims": len(claims)}
    branch_names = sorted({claim.branch for claim in claims})
    branches = [{"name": name} | queue_kpis([row for row in open_queue if row["branch"] == name])
                for name in branch_names]
    eda = eda_segments(claims)
    quality = {
        "rawEvents": len(raw[EVENT_FILE]), "acceptedEvents": len(silver[EVENT_FILE]),
        "duplicateEvents": len(raw[EVENT_FILE]) - len(silver[EVENT_FILE]),
        "rawContacts": len(raw[CONTACT_FILE]), "acceptedContacts": len(silver[CONTACT_FILE]),
        "orphanContacts": len(raw[CONTACT_FILE]) - len(silver[CONTACT_FILE]),
        "joinedClaims": len(claims), "policyRows": len(silver[POLICY_FILE]),
    }
    payload = {
        "asOf": utc_text(AS_OF), "targetDays": TARGET_DAYS, "scoreHours": SCORE_HOURS,
        "quality": quality, "kpis": kpis, "branches": branches, "eda": {"segments": eda},
        "model": model, "modelEvidence": model_evidence(claims, model_report),
        "heroClaimId": HERO_CLAIM_ID, "claims": open_queue,
    }
    hero = next((row for row in open_queue if row["id"] == HERO_CLAIM_ID), None)
    checks = {
        "uniqueClaimGrain": len({claim.claim_id for claim in claims}) == len(claims),
        "quarantineCountsReconciled": len(quarantine) == quality["duplicateEvents"] + quality["orphanContacts"],
        "branchQueueReconciled": all(sum(branch[key] for branch in branches) == kpis[key]
                                     for key in ("open", "atRisk", "overdue", "repeatContacts")),
        "matureEdaDenominatorReconciled": sum(row["count"] for row in eda) == sum(
            claim.breached_target is not None and claim.features is not None for claim in claims),
        "chronologicalHoldout": all(claim.due_at <= HOLDOUT_START for claim in claims if claim.cohort == "train")
        and all(claim.intimated_at >= HOLDOUT_START and claim.due_at <= AS_OF
                for claim in claims if claim.cohort == "holdout"),
        "heroExceptionAvailable": bool(hero and hero["band"] == "At risk" and hero["docPending"]
                                       and hero["contacts48h"] >= 2
                                       and any(item["id"] == "FT-1042-02" for item in hero["evidence"])),
    }
    if not all(checks.values()):
        raise ValueError(f"Claims acceptance check failed: {[name for name, passed in checks.items() if not passed]}")

    for name, rows in silver.items():
        fields = SOURCE_SCHEMAS[name]
        write_csv(data / "silver" / name, fields, (tuple(row[field] for field in fields) for row in rows))
    write_csv(data / "silver" / "quarantined_rows.csv", ("source_file", "record_id", "claim_id", "reason"), quarantine)
    write_csv(data / "gold_claim_features.csv", GOLD_COLUMNS,
              (gold_row(claim, scores.get(claim.claim_id), score_threshold) for claim in claims))
    branch_columns = ("name", "open", "atRisk", "overdue", "repeatContacts")
    write_csv(data / "gold_branch_queue.csv", branch_columns,
              (tuple(branch[key] for key in branch_columns) for branch in branches))
    write_csv(data / "eda_segments.csv", ("label", "count", "breach_count", "rate"),
              ((row["label"], row["count"], row["breachCount"], row["rate"]) for row in eda))
    write_csv(data / "holdout_rankings.csv", RANKING_COLUMNS, rankings)
    write_json(data / "model_evaluation.json", model_report)
    write_json(data / "quality_checks.json", {
        "organization": PORTFOLIO, "dataClassification": "Fully synthetic",
        "seed": None if reuse_source else SEED, "asOf": utc_text(AS_OF),
        "quality": quality, "kpis": kpis, "checks": checks, "hero": hero,
        "sourceSha256": {name: sha256((data / "source" / name).read_bytes()).hexdigest() for name in SOURCE_SCHEMAS},
    })
    app_payload = staging / "app" / "demo-data.js"
    app_payload.parent.mkdir(parents=True, exist_ok=True)
    app_payload.write_text("window.JUNIPER_DEMO_DATA = " + json.dumps(payload, indent=2, ensure_ascii=False,
                                                                   allow_nan=False) + ";\n", encoding="utf-8")
    return quality, kpis, model, model_report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-root", type=Path, default=Path("build/replay"),
                        help="Package directory containing data/ and app/.")
    parser.add_argument("--reuse-source", action="store_true", help="Use the existing data/source extracts.")
    args = parser.parse_args()
    output = args.output_root.resolve()
    output.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(prefix=".claims-build-", dir=output) as directory:
        staging = Path(directory)
        quality, kpis, model, report = prepare(staging, output, args.reuse_source)
        generated = sorted(path for path in (staging / "data").rglob("*") if path.is_file())
        generated.append(staging / "app" / "demo-data.js")
        for path in generated:
            destination = output / path.relative_to(staging)
            destination.parent.mkdir(parents=True, exist_ok=True)
            path.replace(destination)
    print(f"{quality['joinedClaims']} joined claims · {kpis['open']} open · {kpis['atRisk']} at risk · "
          f"{kpis['overdue']} overdue · {kpis['repeatContacts']} repeat-contact open claims")
    print(f"Holdout {model['testCount']} claims · top {model['selectedCount']} for each ranking · "
          f"{report['modelTruePositives']} model hits vs {report['baselineTruePositives']} baseline hits")


if __name__ == "__main__":
    main()

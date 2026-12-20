"""Generate the three source extracts for Juniper Coast General Insurance."""

import csv
from datetime import datetime, timedelta, timezone
import math
import random


AS_OF = datetime(2026, 12, 1, tzinfo=timezone.utc)
HOLDOUT_START = datetime(2026, 11, 1, tzinfo=timezone.utc)
TARGET_DAYS = 7
SCORE_HOURS = 48
SEED = 2042
HERO_CLAIM_ID = "CLM-1042"
PORTFOLIO = "Juniper Coast General Insurance"
BRANCHES = ("Ahmedabad", "Bengaluru", "Delhi NCR", "Kolkata", "Mumbai", "Pune")
PRODUCT = "Private Car Own Damage"
COVERAGE = "Accident repair own damage"

EVENT_FILE = "fast_track_events.csv"
CONTACT_FILE = "genesys_contacts.csv"
POLICY_FILE = "policy_snapshot.csv"
SOURCE_SCHEMAS = {
    EVENT_FILE: ("event_id", "claim_id", "policy_id", "branch", "intimated_at", "event_at", "event_type"),
    CONTACT_FILE: ("interaction_id", "claim_id", "contact_at", "channel", "reason", "summary"),
    POLICY_FILE: ("policy_id", "product", "coverage", "channel"),
}
CONTACT_REASONS = ("STATUS_UPDATE", "DOCUMENT_HELP", "CLAIM_INTAKE")
CONTACT_NOTES = {
    "STATUS_UPDATE": "Customer asked for the current claim status and the next update.",
    "DOCUMENT_HELP": "Customer asked how to share the garage repair estimate.",
    "CLAIM_INTAKE": "Customer confirmed intake details during a follow-up interaction.",
}


def utc_text(timestamp):
    return timestamp.isoformat(timespec="seconds").replace("+00:00", "Z")


def write_csv(path, columns, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(columns)
        writer.writerows(rows)


def fixture_rows():
    rng = random.Random(SEED)
    events, contacts, policies = [], [], []

    def add_claim(number, branch, start, policy_id, milestones, interactions):
        claim_id = f"CLM-{number:04}"
        for index, (hour, event_type) in enumerate(milestones, 1):
            at = start + timedelta(hours=hour)
            if at <= AS_OF:
                events.append((f"FT-{number:04}-{index:02}", claim_id, policy_id, branch,
                               utc_text(start), utc_text(at), event_type))
        for index, (hour, channel, reason, summary) in enumerate(interactions, 1):
            at = start + timedelta(hours=hour)
            if at <= AS_OF:
                contacts.append((f"GX-{number:04}-{index:02}", claim_id, utc_text(at), channel, reason, summary))

    start_day = datetime(2026, 9, 1, tzinfo=timezone.utc)
    number = 2000
    for day_offset in range((AS_OF - start_day).days):
        for _ in range(rng.randint(6, 10)):
            number += 1
            start = start_day + timedelta(days=day_offset, hours=rng.randrange(7, 20),
                                          minutes=rng.choice((0, 15, 30, 45)))
            branch = rng.choice(BRANCHES)
            if policies and rng.random() < 0.10:
                policy_id = rng.choice(policies)[0]
            else:
                policy_id = f"POL-{number:04}"
                policies.append((policy_id, PRODUCT, COVERAGE, rng.choice(("Broker", "Dealer", "Direct"))))
            milestones, interactions = simulate_claim(rng)
            add_claim(number, branch, start, policy_id, milestones, interactions)

    policies.append(("POL-1042", PRODUCT, COVERAGE, "Dealer"))
    add_claim(1042, "Pune", datetime(2026, 11, 26, 9, tzinfo=timezone.utc), "POL-1042",
              [(0, "INTIMATED"), (1, "DOCUMENT_PENDING")], [
                  (7, "Phone", "CLAIM_INTAKE", "Customer confirmed the vehicle is at the repair garage."),
                  (31, "Phone", "STATUS_UPDATE", "Customer asked whether the repair estimate reached the claims desk."),
                  (44, "Chat", "STATUS_UPDATE", "Customer followed up again for the estimate status and a callback time."),
                  (72, "Phone", "STATUS_UPDATE", "Customer reported the garage still had to submit the estimate and requested a callback."),
              ])

    # Plant replay and referential integrity exceptions for the acceptance flow.
    events.append(next(row for row in events if row[0] == "FT-1042-02"))
    contacts.append(("GX-ORPHAN-01", "CLM-ORPHAN", "2026-11-27T13:00:00Z", "Phone",
                     "STATUS_UPDATE", "Synthetic interaction has no matching Fast Track claim."))
    return {EVENT_FILE: events, CONTACT_FILE: contacts, POLICY_FILE: policies}


def simulate_claim(rng):
    pending_hour = rng.randint(2, 8)
    early_close = rng.random() < 0.13
    pending_at_48h = not early_close and rng.random() < 0.43
    contact_count = rng.choices((0, 1, 2, 3, 4), weights=(19, 30, 27, 19, 5))[0]
    early_contact_end = 22 if early_close else SCORE_HOURS
    early_hours = sorted(rng.sample(range(3, early_contact_end + 1), k=contact_count))
    early_reasons = rng.choices(CONTACT_REASONS, weights=(50, 30, 20), k=contact_count)
    status_chasers = early_reasons.count("STATUS_UPDATE")

    if early_close:
        close_hour = rng.randint(24, 47)
    else:
        # Generate outcomes probabilistically so the same signals can occur in timely and breached claims.
        log_odds = -3.25 + 0.9 * pending_at_48h + 0.30 * contact_count + 0.90 * status_chasers
        breach = rng.random() < 1 / (1 + math.exp(-log_odds))
        if breach:
            close_hour = rng.randint(169, 432) if rng.random() < 0.94 else None
        else:
            close_hour = rng.randint(55, 167)

    milestones = [(0, "INTIMATED"), (pending_hour, "DOCUMENT_PENDING")]
    if pending_at_48h:
        if close_hour is not None:
            milestones.append((rng.randint(49, min(close_hour - 2, 200)), "DOCUMENT_RECEIVED"))
    else:
        latest_document_hour = 48 if close_hour is None else min(close_hour - 2, SCORE_HOURS)
        milestones.append((rng.randint(pending_hour + 1, latest_document_hour), "DOCUMENT_RECEIVED"))
    if close_hour is not None:
        milestones.append((close_hour, "CLOSED"))

    maximum_late_hour = 216 if close_hour is None else min(close_hour - 1, 216)
    late_hours = []
    if maximum_late_hour > SCORE_HOURS:
        late_count = rng.choices((0, 1, 2, 3), weights=(27, 38, 27, 8))[0]
        late_hours = sorted(rng.sample(range(SCORE_HOURS + 1, maximum_late_hour + 1), k=late_count))
    late_reasons = rng.choices(CONTACT_REASONS[:2], weights=(75, 25), k=len(late_hours))
    interactions = [(hour, rng.choice(("Phone", "Chat", "Email")), reason, CONTACT_NOTES[reason])
                    for hour, reason in zip(early_hours + late_hours, early_reasons + late_reasons)]
    return milestones, interactions


def generate_source(directory):
    for filename, rows in fixture_rows().items():
        write_csv(directory / filename, SOURCE_SCHEMAS[filename], rows)

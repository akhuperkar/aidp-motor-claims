"""Validate the Juniper Coast notebook package and optionally run it on local Spark."""

import argparse
import hashlib
import json
from pathlib import Path
import re
import tempfile
from unittest.mock import patch


WORKBENCH = Path(__file__).resolve().parents[1]
FIXTURE = WORKBENCH / "data" / "synthetic"
CATALOG = "jc_motor_claims"
RELEASE = "jc_motor_claims_v1"
FIXTURE_ID = "0bc607fc85e848f84a42"
SOURCE_CSVS = ("fast_track_events.csv", "genesys_contacts.csv", "policy_snapshot.csv")
FIXTURE_FILES = (*SOURCE_CSVS, "gold_claim_features.csv", "quality_checks.json", "model_evaluation.json")
NOTEBOOKS = {
    "01_bronze.ipynb": "BRONZE_LOADED",
    "02_silver_timeline.ipynb": "SILVER_VALIDATED",
    "03_gold_executive.ipynb": "GOLD_VALIDATED",
    "04_agent_serving.ipynb": "AGENT_SERVING_READY",
}
QUERY_LIMITS = {"claim_evidence.sql": 1, "claim_timeline.sql": 20}


def check(condition, message):
    if not condition:
        raise ValueError(message)


def validate_fixture():
    digests = {name: hashlib.sha256((FIXTURE / name).read_bytes()) for name in FIXTURE_FILES}
    digest = hashlib.sha256()
    for name, sha in digests.items():
        digest.update(name.encode("utf-8"))
        digest.update(sha.digest())
    check(digest.hexdigest()[:20] == FIXTURE_ID, "Fixture fingerprint differs from the v1 snapshot.")
    expected = json.loads((FIXTURE / "quality_checks.json").read_text(encoding="utf-8"))
    check(expected["sourceSha256"] == {name: digests[name].hexdigest() for name in SOURCE_CSVS},
          "Staged source checksums differ from the quality manifest.")
    procedure = (WORKBENCH / "rag-corpus" / "DEMO-OPS-07.txt").read_text(encoding="utf-8")
    check(procedure.startswith("DEMO-OPS-07 v1.0\n") and "Section 2.1." in procedure and "Section 2.2." in procedure,
          "The local review procedure does not contain the required citation and sections.")
    return expected


def load_notebooks():
    notebooks = {}
    for filename, marker in NOTEBOOKS.items():
        notebook = json.loads((WORKBENCH / "notebooks" / filename).read_text(encoding="utf-8"))
        check(notebook["nbformat"] == 4 and notebook["nbformat_minor"] >= 5, f"Bad format for {filename}.")
        ids = [cell.get("id") for cell in notebook["cells"]]
        check(all(ids) and len(set(ids)) == len(ids), f"Invalid cell IDs in {filename}.")
        cells = []
        for cell in notebook["cells"]:
            if cell["cell_type"] == "code":
                check(cell["execution_count"] is None and not cell["outputs"], f"Saved outputs in {filename}.")
                location = f"{filename} [{cell['id']}]"
                code = "".join(cell["source"])
                compile(code, location, "exec")
                cells.append((location, code))
        sources = "\n".join(code for _, code in cells)
        check(f'CATALOG = "{CATALOG}"' in sources and f'RELEASE = "{RELEASE}"' in sources,
              f"Unexpected target catalog or release in {filename}.")
        check(marker in sources, f"Missing completion marker in {filename}.")
        check(not re.search(r"\b(?:insurance|default|spark_catalog)\.", sources), f"Unapproved namespace in {filename}.")
        notebooks[filename] = cells
    bronze = "\n".join(code for _, code in notebooks["01_bronze.ipynb"])
    check('spark.read.format("binaryFile")' in bronze and 'csv(staged_path(' in bronze,
          "Bronze must read both hashes and CSVs with Spark.")
    return notebooks


def load_queries():
    queries = {}
    for filename, limit in QUERY_LIMITS.items():
        query = (WORKBENCH / "sql" / filename).read_text(encoding="utf-8")
        check(re.match(r"\s*SELECT\b", query, re.I) and ";" not in query, f"Non-read-only statement in {filename}.")
        check(re.findall(r"\{\{(\w+)\}\}", query) == ["claim_key"], f"Missing or unexpected input in {filename}.")
        objects = re.findall(r"(?:FROM|JOIN)\s+(\S+)", query, re.I)
        check(len(objects) == 2 and all(name.startswith(f"{CATALOG}.serving.") for name in objects)
              and f"{CATALOG}.serving.release_status" in objects and "r.status = 'READY'" in query,
              f"Wrong data surface or missing readiness gate in {filename}.")
        check(f"LIMIT {limit}" == query.strip().splitlines()[-1], f"Wrong row cap in {filename}.")
        queries[filename] = query
    return queries


def rehearse(notebooks, queries, expected):
    from pyspark.sql import SparkSession

    with tempfile.TemporaryDirectory(prefix="juniper-local-rehearsal-") as directory:
        warehouse = Path(directory) / "warehouse"
        spark = (
            SparkSession.builder.appName("Juniper Coast Workbench local rehearsal").master("local[2]")
            .config("spark.driver.bindAddress", "127.0.0.1")
            .config("spark.driver.host", "127.0.0.1")
            .config("spark.ui.enabled", "false")
            .config("spark.sql.shuffle.partitions", "2")
            .config("spark.sql.warehouse.dir", str(warehouse))
            .getOrCreate()
        )
        spark.sparkContext.setLogLevel("ERROR")

        def run_notebook(filename):
            env = {"__name__": "__main__", "spark": spark, "display": lambda df: df.take(1)}
            for location, code in notebooks[filename]:
                local = (code.replace(CATALOG + '.', 'spark_catalog.').replace(f'"{CATALOG}"', '"spark_catalog"')
                         .replace('TABLE_FORMAT = "delta"', 'TABLE_FORMAT = "parquet"'))
                exec(compile(local, location, "exec"), env)

        def evidence_sql(filename, claim_key):
            query = queries[filename].replace(f"{CATALOG}.serving.", "spark_catalog.serving.")
            return spark.sql(query.replace("{{claim_key}}", str(claim_key))).collect()

        def marker(schema):
            return spark.table(f"spark_catalog.{schema}.release_status").select("fixture_id", "status").first()

        try:
            with patch.dict("os.environ", {"JC_SOURCE_DIR": FIXTURE.as_uri()}):
                for filename in notebooks:
                    run_notebook(filename)
                for schema in ("silver", "gold", "serving"):
                    check(tuple(marker(schema)) == (FIXTURE_ID, "READY"), f"{schema} did not become ready.")
                gold = spark.table("spark_catalog.gold.executive_kpis").first()
                fields = {"totalClaims": "total_claims", "open": "open_claims", "atRisk": "at_risk_claims",
                          "overdue": "overdue_claims", "repeatContacts": "open_repeat_contact_claims"}
                check({key: gold[column] for key, column in fields.items()} == expected["kpis"], "Gold KPIs differ.")

                hero = evidence_sql("claim_evidence.sql", 1042)
                check(len(hero) == 1 and hero[0].risk_band == "At risk" and hero[0].contacts_48h == 3
                      and hero[0].contacts_as_of == 4 and hero[0].latest_estimate_event_id == "FT-1042-02",
                      "Claim 1042 evidence differs.")
                timeline = {row.evidence_id: row for row in evidence_sql("claim_timeline.sql", 1042)}
                check(len(timeline) == 6 and all(row.full_timeline_count == 6 for row in timeline.values())
                      and not timeline["GX-1042-03"].after_score_cutoff and timeline["GX-1042-04"].after_score_cutoff,
                      "Claim timeline count or feature cutoff differs.")
                check(all(not evidence_sql(query, 99999999) for query in queries), "Unknown claim returned evidence.")

                run_notebook("01_bronze.ipynb")
                for schema in ("silver", "gold", "serving"):
                    check(tuple(marker(schema)) == (FIXTURE_ID, "PREPARING"), f"Bronze rerun did not gate {schema}.")
                check(all(not evidence_sql(query, 1042) for query in queries), "Read tools exposed a PREPARING release.")
                print(f"Local Spark {spark.version} passed with scratch Parquet, including Bronze rerun and gate checks.")
        finally:
            spark.stop()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--spark", action="store_true", help="Execute the four notebooks with local Spark and scratch Parquet.")
    args = parser.parse_args()
    expected = validate_fixture()
    notebooks = load_notebooks()
    queries = load_queries()
    print(f"Validated fixture {FIXTURE_ID}, {len(notebooks)} notebooks and {len(queries)} bounded queries.")
    if args.spark:
        rehearse(notebooks, queries, expected)


if __name__ == "__main__":
    main()

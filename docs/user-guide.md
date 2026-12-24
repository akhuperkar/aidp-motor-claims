# Reproduce Juniper Coast motor claims

Choose an offline rehearsal or continue through the cloud steps. All examples use synthetic data. No access to the original author's environment is required.

## 1. Start offline

Install Git and Python 3.12 or 3.13. These checks use the standard library.

```sh
git clone https://github.com/akhuperkar/aidp-motor-claims.git
cd aidp-motor-claims
python3 scripts/verify_workbench.py
python3 data/generator/build_demo_data.py
python3 scripts/package_tool.py
python3 -m unittest discover -s tests -v
python3 -m http.server 8041 --bind 127.0.0.1
```

Use [the claims app](http://127.0.0.1:8041/apps/offline-claims-app/) and [the six-page preview](http://127.0.0.1:8041/analytics/dashboard-preview/). You can also open the two index.html files directly. Stop the server with Ctrl+C before supplying environment-specific settings. The app simulates a local review. Refreshing resets in-memory decisions. Use [the demo guide](demo-guide.md) to rehearse.

### Explore the model offline

1. Open **Claims productivity → Model evidence** or follow the [direct link](http://127.0.0.1:8041/apps/offline-claims-app/#claims/model) with the local server running.
2. Switch between **20**, **39** and **60 slots**. Watch the comparison, precision, recall and confusion matrix change together. The same 154 test claims appear in every scenario.
3. Scroll to **Training and testing distribution** and **Feature importance**. Check why the October gap is excluded and which signals were available at 48 hours.
4. Try the **50% cutoff**. The number of flagged open claims falls from 12 to 3. The test matrix stays fixed. Select **Published cutoff** to restore the original scenario.
5. Choose **Review CLM-1042 in Insight Agent** and find the fourth contact. Use Back to return to your selected capacity. Reload the model page to reset to 39 slots and the published cutoff.

See [how to read the numbers](metrics-and-methodology.md#model-and-evidence) for the full breakdown.

### Optional Spark rehearsal

Use a working Java 17 installation, a Python virtual environment and permission to bind loopback sockets.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install pyspark==4.0.0
python scripts/verify_workbench.py --spark
```

The rehearsal redirects notebooks 01–04 to local Spark with temporary Parquet storage. It checks two case queries, missing IDs, portfolio totals, the event cutoff and the release status on a Bronze rerun. The first four notebooks use Delta in Workbench. Notebook 05 requires the AIDP connector.

## 2. Prepare a separate cloud workspace

Use an authorised OCI region with an AIDP workspace, a compatible Spark cluster, Object Storage, a connected Autonomous AI Lakehouse and access to the required model, agent compute and Registry. OAC and Agent Hub are needed only for the corresponding sections. Confirm privileges for workspace files, schemas, the staging prefix, the four destination objects and intended users. Running cloud compute and inference may incur charges.

In Data, create a **dedicated standard catalog** called `jc_motor_claims`. Keep all four schemas exclusively for this example. Allow the workflow to create and replace its own Delta tables. Use a separate reader for SQL tools. Verify an external catalog connected to the target Lakehouse and its existing GOLD schema. Reserve the prefix MC_JC01_ there. If those objects already belong to someone else, choose a separate schema or Lakehouse. Never reuse a production catalog.

## 3. Stage the pinned files

Use an existing private bucket and an unused prefix. The OCI CLI should already be authenticated. Set OCI_REGION, BUCKET and NAMESPACE in your shell using your own environment. Verify the upload destination before proceeding.

```sh
: "${OCI_REGION:?Set OCI_REGION}" "${BUCKET:?Set BUCKET}" "${NAMESPACE:?Set NAMESPACE}"
PREFIX="juniper-coast/v1/fixture"
oci os object bulk-upload --region "$OCI_REGION" --namespace-name "$NAMESPACE" --bucket-name "$BUCKET" --src-dir data/synthetic --object-prefix "$PREFIX/" --no-overwrite
python3 scripts/configure.py --source "oci://$BUCKET@$NAMESPACE/$PREFIX" --catalog jc_motor_claims --external aidp_external_catalog
```

Alternatively upload the six files under [data/synthetic](../data/synthetic) through the console, using their original names and bytes. Provide the same URI to the configuration command. Do not upload a ZIP. The procedure is ingested separately.

The [example settings](../config/environment.example.yaml) show the naming convention. The script takes command-line flags and writes private, resolved copies to build/upload. For a different standard catalog, use a new name starting with jc_. Supply the connected external catalog name. Keep the supplied Gold schema and MC_JC01_ prefix across notebooks, OAC and ontology. If your schema differs, adapt 05, the SQL and connector settings in 07, the model and every query together. Avoid a JC_SOURCE_DIR override on shared compute. Use a new --out directory for another setup. Never commit build/.

## 4. Run the medallion workflow

Create a new folder in your workspace. Import the eight notebooks from build/upload/notebooks. Read 00. Attach each processing task to the same permitted Spark compute. Confirm access to the staging prefix from the compute identity. Create a manual workflow using [the dependency list](../config/workflow.json) and the following tasks.

| Task | After | Verify |
|---|---|---|
| 01 Bronze | Start | BRONZE_LOADED and fixture 0bc607fc85e848f84a42 |
| 02 Silver | 01 | SILVER_VALIDATED, 727 claims, one duplicate and one orphan |
| 03 Gold | 02 | GOLD_VALIDATED, 61 open, 17 overdue, 12 at risk |
| 04 Agent serving | 03 | AGENT_SERVING_READY and one matching CLM-1042 |
| 05 Publish Lakehouse | 03 | AILH_PUBLICATION_VERIFIED and four exact readbacks |

Keep scheduling off. For the first run inspect the destination in 05 and confirm table creation privileges before starting. Start one run and wait for both downstream tasks. The standard catalog uses overwrite for demo-owned data. Rerunning Bronze temporarily invalidates downstream readiness. Complete 02–04 before reopening the tools. Notebook 05 checks existing tables before writing and rejects mismatches.

![Recorded workflow](../media/screenshots/workflow.png)

Run 06 manually to trace CLM-1042. Verify the pending estimate event and the fourth contact outside the score window. Inspect branch totals and verify one UTC snapshot in every published table. The example values in the films use earlier isolated object names containing Film 01. Use the portable names in this repository.

## 5. Build the analysis layer

1. Create four separate Oracle Analytics datasets and six native canvases following [the analytics guide](../analytics/README.md). Check Pune, queue filters and the Assistant.
2. Build the [ontology](../ontology/enrichment-guide.md) on the four published tables and review the five edges. Run 07 and select the estimate event. The custom graph reads the published snapshot through Spark.
3. Configure [Deep Insights](../deep-insights/README.md), attach the reviewed ontology, add the six roles and evaluate the four questions. Verify the returned visual separately.

## 6. Add the handler workflow

1. Run the tool packaging script from step 1. Use the prepared build/upload/agents instructions and SQL for your catalog. Follow the [Agent Builder steps](../agents/workflow/README.md) for the two executors, supervisor, skills, procedure knowledge base and chart tool.
2. Test each node before testing Playground. Check the negative cases and the full pending-proposal flow. Register and deploy [the agents](../agent-card/README.md) to the intended audience.
3. Start a fresh Agent Hub chat for Deep Insights. Use a separate [Chat session](../apps/agent-copilot/README.md) for triage. Follow [the exact prompts](demo-prompts.md). Check that the case references agree with the graph.

## 7. Close and repeat safely

Save the workflow run ID, fixture fingerprint, row counts, prompt outputs and agent versions privately. Stop test compute and unused deployments that you own. Leave shared services, catalogs and connections intact. Rehearse in a new conversation whenever you change the snapshot. See [troubleshooting](troubleshooting.md) before retrying a failed stage.

# Verification guide

## Local checks

Run `python3 -m unittest discover -s tests -v` from the repository root. The suite checks fixture hashes, deterministic rebuild, feature and branch counts, notebook syntax, chart inputs and reconciliation, tool packaging, ontology keys, evaluation correspondence, private configuration, relative links and presentation structure.

The **Validate demo** workflow runs this suite on GitHub Actions and rebuilds the dashboard preview to detect changes. The ML tests reconcile the shipped training split and coefficients with the regenerated data, compare all 154 model and rule rankings and check the expected matrix counts at 20, 39 and 60 slots.

With Java 17 and PySpark 4.0.0 available, run `python3 scripts/verify_workbench.py --spark`. The local rehearsal ran 01–04 using scratch Parquet and loopback Spark. Checks cover the two case queries, no results for an unknown ID, the six-event timeline and a Bronze rerun that must withhold stale data. Scratch execution does not exercise managed Delta or external catalog connectors.

### Local browser checks

The optional smoke test uses Node.js, Playwright and Google Chrome. Install Playwright in a separate test environment. With the module on the Node search path, run `node tests/browser.cjs`. The test disables network access, prepares and approves the simulated task, checks all six preview pages and opens CLM-1042 in Pune’s at-risk queue.

The browser test also opens Model evidence, checks the distribution, feature order and weights, and exercises all three staffing limits. It verifies the precision, recall, four matrix cells, independent queue cutoff, CLM-1042 drill-down, back navigation, reload and layouts from 320 to 1512 pixels. Run it separately from the Python checks in GitHub Actions.

## Workspace checks

The YouTube walkthrough shows an isolated reference implementation. Recheck Delta execution, external publication, ontology discovery and deployment, OAC data binding, registry permissions, model behaviour and client rendering in each target workspace. Keep actual run IDs and tenant details private.

The source evaluation had four passing written-answer checks. The included DFL candidates have portable names and require fresh verification. A previous Workbench state conflict prevented confirmation of Golden Question publication. Do not report a published set until all four entries are visible after reload.

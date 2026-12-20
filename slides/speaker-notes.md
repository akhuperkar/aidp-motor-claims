# Presenter notes

## 1. Motor claims triage

How can the team find one claim before it becomes overdue? The company and every record are fictional. The offline worklist opens the story. Source: apps/offline-claims-app.

## 2. Which claims can the team still help?

Use the dashboard to separate the 17 overdue, 12 at risk and 32 other open cases. The snapshot is 1 December 2026 at 00:00 UTC. Source: data/synthetic/quality_checks.json.

## 3. One snapshot serves analytics and triage

Open workflow details. Show the verified fixture ID where Gold and serving each report READY. The two paths share one release. Source: config/workflow.json and notebooks 01–05.

## 4. A branch rate needs the right denominator

Follow the ontology from the portfolio to Pune. Demonstrate how a careless join can multiply counts. The graph is custom HTML in a Spark notebook. Source: ontology/reviewed-model.json.

## 5. Pune accounts for half of the at-risk cases

Ask the portfolio question without requesting a chart. Verify the six-branch visual and the distinction between 6/16 and 6/12. Source: data/synthetic/gold_claim_features.csv.

## 6. What is holding up CLM-1042?

Select claim review, expand the claim, then inspect the estimate event. The branch relationship and the recorded case evidence have different sources. Source: notebooks/07_ontology_explorer.ipynb.

## 7. The fourth contact came after scoring

Compare GX-1042-03 and GX-1042-04. The latter was unavailable at the scoring cutoff on 28 November. Source: data/synthetic/genesys_contacts.csv.

## 8. The supervisor checks evidence and procedure

Show the no-code flow, evidence tools and skills. Open DEMO-OPS-07 sections 2.1 and 2.2. A missing source blocks the proposed follow-up. Source: agents/workflow/flow.json and rag-corpus/DEMO-OPS-07.txt.

## 9. The handler decides the next check

Show the proposal ID and confirm it only in the same conversation. In a fresh conversation test an unmatched approval. Source: agents/testing/prompts.md.

## 10. How to test the business value

These are proposed measurements, not results. The source system, human review policy and production controls would require validation. See docs/user-guide.md and docs/demo-guide.md.

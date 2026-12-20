# Create the portfolio insights agent

These are reusable settings derived from the demo. The six expert files are editable role instructions. Review them against the experts generated in your workspace.

1. Complete the [ontology review](../ontology/enrichment-guide.md) and confirm the deployment timestamp. Select Deep Insights in the same workspace and create Juniper Coast Motor Claims Insights on that ontology. Select all four Gold tables where prompted.
2. Use the description from [the card](../agent-card/deep-insights.json). Wait for metadata preparation. Review table names and synonyms in Agent context, then add [business context](agent-context.md). Add [instructions](instructions.md) and [guardrails](guardrails.md) in the corresponding editors. If the editor exposes only one instruction field, combine the three texts.
3. In the expert settings, map the generated roles to the six [expert descriptions](experts). Review the assigned tables. Keep the shared definitions consistent across the compact and full fields. Save, reopen and check the saved descriptions.
4. Run the [investigation](../docs/demo-prompts.md) in a fresh session. Inspect citations, numerical values and the rendered chart. Spot-check against the notebook totals. A generated summary alone cannot confirm chart rendering.
5. In Evaluations create a set from [questions.csv](evaluations/questions.csv). Map question to the test prompt and reference_answer to the written expectation. Run all four and inspect the result for each. Check the chart separately against [the rubric](evaluations/README.md).
6. For Golden Questions preview [candidates.csv](golden-questions/candidates.csv) in the Golden Questions editor. Verify query language, schema names and column bindings in your workspace. Execute the DFL queries first. Submit only after the local model resolves them. Refresh the published list and check each saved row. If shared content is ontology-managed or a state conflict appears, keep the evaluation set, check the owning ontology editor and consult the workspace administrator. Do not delete shared questions to retry.
7. Register and deploy following [agent cards](../agent-card/README.md). In Agent Hub choose the deployed insights agent, select Thinking if available and start a fresh chat.

The source demonstration recorded a passing evaluation. The portable questions have new object names. Golden Question publication was unresolved in the source workspace. This package makes no claim of publication in another workspace.

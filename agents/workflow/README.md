# Assemble the triage workflow

Use these JSON recipes as field guides for Workbench. They describe the demo independently of the product's native export format.

```mermaid
flowchart TD
  Chat[Chat trigger] --> S[Claims_Triage_Supervisor]
  S --> E[Claims_Evidence]
  S --> P[Policy_Research]
  E --> C[Claim_Summary]
  E --> T[Claim_Timeline]
  E --> Q[Portfolio_Snapshot]
  E --> A[Backlog_Chart]
  P --> K[Policy_Lookup]
```

![No-code workflow in Agent Builder](../../media/screenshots/builder.png)

1. Run notebooks 01–04 and check the Gold and serving release markers. Create the knowledge base `jc_claims_policy` using only [the synthetic procedure](../../rag-corpus/DEMO-OPS-07.txt). Wait for ingestion, then test retrieval of sections 2.1 and 2.2.
2. Open Agents in Workbench and create a chat workflow. Select a permitted tool-capable model and compatible compute. Place the [supervisor](../supervisor/node.json) below the trigger, [Claims Evidence](../executors/claims-evidence/node.json) on the left and [Policy Research](../executors/policy-research/node.json) on the right. Set each name, description and adjacent instructions.md. Connect each executor to the supervisor.
3. Create separate skill folders for [case review](../skills/jc_claims_triage/SKILL.md) and [backlog](../skills/jc_open_backlog/SKILL.md). Preserve SKILL.md and attach to the supervisor and evidence agent respectively. Policy Research uses its retrieval instructions directly.
4. Use the recipes in [tools](../tools). Attach the three SQL tools to Claims Evidence with the corresponding SQL from the repository root. Bind claim_key as a required positive integer for both case queries. Validate before binding and never substitute user text into SQL. Use read access on Gold and serving. Leave Portfolio Snapshot parameterless.
5. Add Policy Lookup to Policy Research with the indexed procedure, references enabled and the saved sample query.
6. From the project root run `python3 scripts/package_tool.py`. Add a custom code tool under Claims Evidence, upload `build/Backlog_Chart.zip` and set the workflow name to Backlog_Chart. Workbench supplies the aidputils runtime. Pass all five values from one Portfolio Snapshot row. Save test defaults only in the individual test panel.
7. Apply the [guardrails](../guardrails/README.md). Test each tool against its recipe, then each node with its test_prompt. Save, validate and launch a Playground test deployment. Run the [three-turn rehearsal](../testing/prompts.md) in a fresh conversation. The supervisor writes the final answer. Expect one chart for the breakdown and prose for individual cases.
8. Register the tested version, complete [the agent card](../../agent-card/README.md) and deploy it. Repeat the same checks from the intended client. Record the version, date, transport and final visible result. Stop unused test deployments.

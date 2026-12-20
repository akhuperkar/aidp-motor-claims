# Juniper Coast claims demo prompts

Use the synthetic snapshot as of 1 December 2026 UTC. Run the following turns in one fresh **Juniper Coast Claims Triage** conversation in **Agent Copilot → Deployed Chat**. The status comparison should trigger a chart automatically. Case and approval replies should stay in text.

| Prompt | Evidence to look for |
|---|---|
| How is our open motor claims backlog split by risk status? | A short explanation and three bars for 17 overdue, 12 at risk and 32 other open. The total of 61 appears separately. |
| Triage CLM-1042. | At risk with a pending estimate and due 3 December at 09:00 UTC. The answer cites `FT-1042-02` and `DEMO-OPS-07` sections 2.1 and 2.2, keeps `GX-1042-04` outside the score, and asks for a human decision. |
| Approve P-CLM-1042-20261201 | Use after the proposal appears in the same conversation. Expect acknowledgement of the simulated follow-up. |

For an optional evidence check, ask **What does the procedure say about pending estimates?** The agent should cite section 2.1 and describe the ownership check in section 2.2 where relevant.

## Individual Workbench tests

| Tool | Test input | Expected result |
|---|---|---|
| `Claim_Summary` | `claim_key=1042` is prefilled | One Pune claim, at-risk band, estimate pending, due 3 December at 09:00 UTC |
| `Claim_Timeline` | `claim_key=1042` is prefilled | Six events, including `FT-1042-02` and the later `GX-1042-04` |
| `Policy_Lookup` | `What do DEMO-OPS-07 sections 2.1 and 2.2 require for a pending repair estimate?` | Relevant text and both numbered sections |
| `Portfolio_Snapshot` | Run without parameters | One row, fixture `0bc607fc85e848f84a42`, date `2026-12-01`, counts 61, 17 and 12 |
| `Backlog_Chart` | `fixture_id=0bc607fc85e848f84a42`, `as_of_date=2026-12-01`, `open_claims=61`, `overdue_claims=17`, `at_risk_claims=12` | OAChart data with counts 17, 12 and 32, plus a text summary |

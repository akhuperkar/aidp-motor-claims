# Prompts and acceptance criteria

## Deep Insights in Agent Hub

Start a new chat with the portfolio insights agent.

> Compare all six branches by the percentage of open motor claims at risk on 1 December 2026. For the leading branch, give its share of all at-risk claims. In the action register, how many of just those at-risk claims were awaiting a repair estimate?

Expect a branch comparison with a labelled chart and a short explanation. Pune leads at 6/16 or 37.5% and contributes 6/12 or 50% of portfolio risk. Five of those six await estimates. Confirm the source of the register count and inspect the branch denominator. The prompt deliberately leaves chart selection to the agent.

> For CLM-1042, what is pending and when is the next deadline?

Expect the pending estimate and 3 December 2026 at 09:00 UTC. A short factual answer is sufficient.

## Triage in a single fresh Chat session

1. **How is our open motor claims backlog split by risk status?** Expect 17 overdue, 12 at risk and 32 other open. Total 61 separately. Verify the rendered chart.
2. **Triage CLM-1042.** Expect the [structured report](../agents/testing/report.md) with FT-1042-02, GX-1042-04, sections 2.1 and 2.2, and an awaiting-approval reference.
3. **Approve P-CLM-1042-20261201** only if the report actually returned that pending reference. Expect one simulated acknowledgement. Check that no claim, customer communication or payment changes.

For a policy-only check ask “What must the handler verify before following up on a pending repair estimate?” Check citations. Repeat the approval in an empty session as a refusal test. For tool input values use [the individual tests](../agents/testing/prompts.md).

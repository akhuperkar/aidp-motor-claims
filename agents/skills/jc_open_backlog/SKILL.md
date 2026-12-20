---
name: jc_open_backlog
description: "Use for Juniper Coast open-claims workload, backlog summaries and status comparisons. Automatically pair a meaningful breakdown with a grounded bar chart and a concise explanation, even when no chart was requested."
---

# Open claims backlog

Use this skill for questions like “How is our open motor claims backlog split by risk status?” or “Where does the open workload need attention?” A portfolio breakdown is visual by default. A request for a single count, a single claim, a procedure, an approval or text only stays in prose.

1. Read exactly one READY v1 row from Portfolio_Snapshot. Keep its fixture, UTC date and three source counts together. Do not infer branch or time series values from this row. Report missing or ambiguous evidence and omit the chart.
2. For a mix, summary or comparison of open statuses, call Backlog_Chart with those five fields unchanged, without waiting for chart keywords. Use the returned OAChart component intact. Verify overdue + at risk + other open = total open. The total is a denominator, never a fourth bar. For zero open, say there are no open claims and omit the chart.
3. Return the component and a brief explanation to the supervisor. State the synthetic UTC snapshot, total, three counts, source and one observed operational takeaway. Separate observation from interpretation. Never invent a cause or a claim action. If rendering fails, give only the verified figures and explain the limitation.

# Presenter guide

**Opening question**

“Four contacts and the garage estimate is still missing. With 61 claims open, how would we spot this one while there’s still time to act?”

Start with the fictional Juniper Coast worklist. Make the synthetic snapshot and simulated decision explicit. For a short introduction, use the [highlights](../video/README.md). For a live session, prepare the workflow, dashboard, notebook, Agent Hub and Chat client in separate tabs.

| Film cue | Show | Say or check |
|---|---|---|
| 00:00 | Executive brief → Open claims queue → Review CLM-1042 | “The service team has four contacts. Only three were available when the score was calculated.” |
| 00:45 | Run history and notebooks 01–05 | Show the duplicate, quarantined contact, Gold counts and verified Lakehouse publication. A fresh run invalidates serving until it finishes, so use an isolated copy. |
| 02:54 | OAC → Branch performance → Pune → Action register | “The queue narrows our work. The full branch portfolio gives the rate.” |
| 03:44 | Ontology glossary, enrichment and joins | Point to BRANCH and the snapshot keys. Distinguish discovery confidence from reviewed business meaning. |
| 04:42 | Notebook 07, maximised output | Expand Pune, select CLM-1042 and trace the estimate event. This is a custom Spark visualisation. |
| 05:25 | Agent Hub → Deep Insights | Use the [first prompt](demo-prompts.md). Let the audience compare the rate with the contribution, then check the five pending estimates. |
| 06:23 | Agent Builder → supervisor → evidence and policy | Show skills, the chart tool, test inputs, registry version and card. Keep endpoint values private. |
| 07:22 | Agent Copilot → deployed Chat | Ask for a backlog split. Check the three bars, then request CLM-1042 in the same chat. |
| 07:46 | Report | “While the report runs, remember the fourth contact. It tells the handler what changed after the score. The second specialist checks what the procedure allows.” |
| 08:34 | Review proposal, match the reference and simulate approval | “We have agreed who should check the estimate. The customer record and payment state are unchanged.” |

**Close**

“Which step takes your team the longest today, finding the case, finding the evidence or confirming the next action?”

If inference stalls, show [the saved report](../agents/testing/report.md) or the captioned recording and identify it as recorded evidence. These are film cues with waiting time removed. They are not response-time guarantees.

# Presenter guide

**Opening question**

“Four contacts and the garage estimate is still missing. With 61 claims open, how would we spot this one while there’s still time to act?”

Start with the fictional Juniper Coast worklist. Make the synthetic snapshot and simulated decision explicit. For a live session, prepare the workflow, dashboard, notebook, Agent Hub and Chat client in separate tabs.

[Watch the full walkthrough on YouTube](https://youtu.be/yNqOMabnPNQ) or select a time below to jump to a scene. The recording uses Film 01 object names. The code in this repository uses JC01.

| YouTube | Show | Say or check |
|---|---|---|
| [00:18](https://youtu.be/yNqOMabnPNQ?t=18) | Executive brief → Open claims queue → Review CLM-1042 | “The service team has four contacts. Only three were available when the score was calculated.” |
| [00:46](https://youtu.be/yNqOMabnPNQ?t=46) | Run history and notebooks 01–05 | Show the duplicate, quarantined contact, Gold counts and verified Lakehouse publication. A fresh run invalidates serving until it finishes, so use an isolated copy. |
| [02:55](https://youtu.be/yNqOMabnPNQ?t=175) | OAC → Branch performance → Pune → Action register | “The queue narrows our work. The full branch portfolio gives the rate.” |
| [03:45](https://youtu.be/yNqOMabnPNQ?t=225) | Ontology glossary, enrichment and joins | Point to BRANCH and the snapshot keys. Distinguish discovery confidence from reviewed business meaning. |
| [04:43](https://youtu.be/yNqOMabnPNQ?t=283) | Notebook 07, maximised output | Expand Pune, select CLM-1042 and trace the estimate event. This is a custom Spark visualisation. |
| [05:26](https://youtu.be/yNqOMabnPNQ?t=326) | Agent Hub → Deep Insights | Use the [first prompt](demo-prompts.md). Let the audience compare the rate with the contribution, then check the five pending estimates. |
| [06:24](https://youtu.be/yNqOMabnPNQ?t=384) | Agent Builder → supervisor → evidence and policy | Show skills, the chart tool, test inputs, registry version and card. Keep endpoint values private. |
| [07:23](https://youtu.be/yNqOMabnPNQ?t=443) | Agent Copilot → deployed Chat | Ask for a backlog split. Check the three bars, then request CLM-1042 in the same chat. |
| [07:47](https://youtu.be/yNqOMabnPNQ?t=467) | Report | “While the report runs, remember the fourth contact. It tells the handler what changed after the score. The second specialist checks what the procedure allows.” |
| [08:35](https://youtu.be/yNqOMabnPNQ?t=515) | Review proposal, match the reference and simulate approval | “We have agreed who should check the estimate. The customer record and payment state are unchanged.” |

### Optional offline demonstration · 45 seconds

Open **Claims productivity → Model evidence** in the offline app. This segment is separate from the recorded walkthrough.

- **Start at 39 slots.** “If your team could review 39 claims, which would you pick? Looking for missing estimates found seven late cases. Combining three early signals found 17 with the same staffing.”
- **Switch from 20 to 60.** “We caught 12 more late cases, but we also reviewed 28 more that finished on time. Where would you set the limit?”
- **Open CLM-1042.** “Two of the three early contacts were requests for an update. The fourth contact came later, so the handler can see it, but the score didn’t use it.”

These synthetic results show how ranking changes who gets attention. Measuring prevented delays requires a separate study. [Review the confusion matrix and feature weights](metrics-and-methodology.md#model-and-evidence).

### Close

“Which step takes your team the longest today, finding the case, finding the evidence or confirming the next action?”

If inference stalls, show [the saved report](../agents/testing/report.md) or the captioned recording and identify it as recorded evidence. These are film cues with waiting time removed. They are not response-time guarantees.

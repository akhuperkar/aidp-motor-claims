# Motor claims triage with Oracle AI Data Platform

[![Validate demo](https://github.com/akhuperkar/aidp-motor-claims/actions/workflows/validate.yml/badge.svg)](https://github.com/akhuperkar/aidp-motor-claims/actions/workflows/validate.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-23645e)](LICENSE)
[![Oracle AI Data Platform](https://img.shields.io/badge/Oracle-AI%20Data%20Platform-b94432)](docs/architecture.md)
[![Spark](https://img.shields.io/badge/Apache-Spark-d65f2b)](notebooks)
[![Synthetic data](https://img.shields.io/badge/data-synthetic-316578)](data/README.md)

![Motor claims triage. Pune claim CLM-1042 has four contacts and a missing repair estimate.](media/cover.png)

**The garage estimate is missing. The customer has contacted the claims team four times. With 61 claims open, how can a handler spot this case before it becomes overdue?**

**[Watch the full walkthrough on YouTube](https://youtu.be/yNqOMabnPNQ)** · [Build guide](docs/user-guide.md) · [Presentation](slides/motor-claims.pptx)

Juniper Coast General Insurance is fictional. All 727 claims are synthetic. Follow **CLM-1042** from a branch worklist through Spark, Oracle Analytics, an enriched ontology and two agent experiences. A handler reviews the proposed follow-up. Every approval is simulated.

## Try the case in two minutes

```sh
git clone https://github.com/akhuperkar/aidp-motor-claims.git
cd aidp-motor-claims
python3 -m unittest discover -s tests -v
python3 -m http.server 8041 --bind 127.0.0.1
```

1. Open [the worklist](http://127.0.0.1:8041/apps/offline-claims-app/). Select **Open claims queue → Review CLM-1042 → Prepare claim review**. Check the fourth contact and edit the suggested follow-up.
2. In **Claims productivity**, open [Model evidence](http://127.0.0.1:8041/apps/offline-claims-app/#claims/model). With 39 reviews, the model found **17 of 36 late claims** and the missing-estimate rule found **7**. Try 20 or 60 slots to see how many late claims each list catches. [See the screenshot and calculations](docs/metrics-and-methodology.md#model-and-evidence).
3. Open [the dashboard](http://127.0.0.1:8041/analytics/dashboard-preview/). Choose **Branch performance → Pune → At risk**. Open CLM-1042. Check the four contacts and the target time.
4. Compare the evidence with [the expected report](agents/testing/report.md). Stop the server with Ctrl+C.

The offline app and preview work without an Oracle account. To run the Spark workflow, publish the marts and create the agents, follow [the cloud steps](docs/user-guide.md).

## Why the denominator matters

At 00:00 UTC on 1 December 2026, 17 of the 61 open claims are overdue. Another 12 are at risk, leaving 32 other open claims. The action register contains 53 eligible cases. Using that queue as the full backlog would distort the rate.

| Business question | Synthetic finding | Evidence |
|---|---|---|
| Where is the highest risk rate? | Pune, 6 of 16 open claims or **37.5%** | Branch operations |
| How much of the portfolio risk sits there? | 6 of 12 at-risk claims or **50%** | Branch and portfolio totals |
| Which cases need an estimate check? | **5 of 6** at-risk Pune cases | Action register |
| Why are there two contact counts? | **3** at scoring, **4** at review | Time-stamped evidence |

[![Deep Insights compares branches and explains the counts in Agent Hub](media/investigation.gif)](https://youtu.be/yNqOMabnPNQ?t=326)

## How the demo works

[![Architecture from source records through two decision paths](media/architecture/journey.png)](docs/architecture.md)

The portfolio agent uses reviewed Gold relationships to compare branches. The triage workflow retrieves one claim’s event history and the supporting procedure. The two paths share a release identifier and a UTC cutoff.

[![Custom Spark notebook graph expanding a Pune claim to show repair evidence](media/evidence.gif)](https://youtu.be/yNqOMabnPNQ?t=283)

The interactive graph is custom HTML in [notebook 07](notebooks/07_ontology_explorer.ipynb). It combines reviewed relationships with live reads from the published tables. The graph makes it possible to trace a branch finding to one estimate event.

## Explore the repository

| Start here | What you can do |
|---|---|
| [Architecture](docs/architecture.md) · [Data dictionary](docs/data-dictionary.md) · [Metrics](docs/metrics-and-methodology.md) | Check lineage, grains, model inputs and denominators |
| [Setup](docs/user-guide.md) · [Troubleshooting](docs/troubleshooting.md) · [Optional Codex handoff](docs/how-to-build-with-codex.md) | Reproduce the implementation in a separate environment |
| [Data](data/README.md) · [Notebooks](notebooks) · [Workflow](config/workflow.json) · [SQL](sql) | Regenerate the snapshot and prepare the serving tables |
| [Analytics](analytics/README.md) · [Ontology](ontology/enrichment-guide.md) | Rebuild six canvases and review the five relationships |
| [Deep Insights](deep-insights/README.md) · [Evaluation rubric](deep-insights/evaluations/README.md) | Configure the six expert roles and test analytical answers |
| [Agent Builder](agents/workflow/README.md) · [Skills](agents/skills) · [Tools](agents/tools) · [Guardrails](agents/guardrails/README.md) | Build and test the supervisor and two specialists |
| [Agent cards](agent-card/README.md) · [Chat client](apps/agent-copilot/README.md) | Register agents and compare client behaviour |
| [Presenter guide](docs/demo-guide.md) · [Demo prompts](docs/demo-prompts.md) · [YouTube walkthrough](https://youtu.be/yNqOMabnPNQ) · [Slides](slides) | Present the business story |
| [Validation](validation/README.md) · [Tests](tests) | Distinguish offline evidence from workspace checks |

The release includes reproducible code and configuration examples. Some Workbench settings require manual entry. The OAC JSON is a layout reference. The four Golden Question candidates require workspace verification. No production workflow, credentials or live endpoints are included.

## Attribution and reuse

Created by **Abhijit Khuperkar**. Original project material is available under the [MIT License](LICENSE). See [NOTICE](NOTICE) for attribution and third-party rights, [CITATION.cff](CITATION.cff) to cite this release and [CONTRIBUTING.md](CONTRIBUTING.md) to suggest changes.

# How to read the numbers

Use one UTC snapshot at 00:00 on 1 December 2026. The fixtures are synthetic. Totals refer to distinct claims unless an event or interaction grain is explicit.

| Measure | Calculation | Reference |
|---|---|---|
| Open | Open at snapshot | 61 of 727 |
| Overdue | Still open at or past the seven-day UTC deadline | 17 |
| At risk | Open, scored and flagged before the deadline | 12 |
| Other open | Open minus overdue minus at risk | 32, including 17 standard and 15 pending a score |
| Repeat contact | Open with at least two accepted contacts | 41 |
| Queue | Open and overdue, at risk, pending an estimate or a repeat contact | 53 |
| Pune risk rate | Pune at risk / Pune open | 6/16 = 37.5% |
| Pune contribution | Pune at risk / all at risk | 6/12 = 50% |
| Estimate gap | Distinct Pune at-risk claims with an estimate pending | 5/6 |
| Observed breach rate | Sum observed breaches / sum matured claims | Exclude immature cases from the denominator |

For the queue, apply priority in the listed order. Break ties by earlier deadline, higher score with nulls last, then claim ID. The queue omits eight open cases. Never use it for the portfolio denominator.

## Model and evidence

At 48 hours, which claims are likely to miss the seven-day closure target? A logistic regression ranks claims that are still open. A claim counts as late if it closes after the deadline or remains open past it. The comparison rule gives priority to missing repair estimates. Both rankings break ties by earlier intake and then by claim ID.

Open **Claims productivity → Model evidence** in the [offline app](../apps/offline-claims-app/index.html#claims/model) after downloading the repository.

![The 39-slot view compares 17 model hits with 7 rule hits and shows the matrix, time split and three feature weights.](../media/screenshots/model-evidence.png)

### Which claims went into training and testing?

Of 727 synthetic claims, 619 were open at hour 48 and eligible for scoring. The other 108 closed early or had yet to reach hour 48. Of the scored claims, 39 still had time left on their seven-day clock. That leaves 580 with known outcomes.

| Intake dates in 2026 UTC | Use | Claims | Late | On time | Late rate |
|---|---|---:|---:|---:|---:|
| 1 Sep – 24 Oct | Training | 373 | 76 | 297 | 20.4% |
| 25 – 31 Oct | Excluded time gap | 53 | 17 | 36 | 32.1% |
| 1 – 23 Nov | Testing | 154 | 36 | 118 | 23.4% |
| **All known outcomes** | | **580** | **129** | **451** | **22.2%** |

The 53 October claims had deadlines in November. Leaving them out keeps future outcomes out of training. Of the 527 remaining claims, 70.8% trained the model and the later 29.2% tested it.

### Which signals mattered?

The bars show the size of each standardized logistic regression coefficient. A positive weight means a higher value raised the fitted risk score when the other inputs stayed fixed. These weights measure associations. They do not establish causes or tell us what percentage of delays a feature explains.

| Signal at hour 48 | Weight |
|---|---:|
| Requests for a status update | +0.851 |
| Total contacts, including those requests | +0.452 |
| Repair estimate still pending | +0.234 |

**CLM-1042** came in on 26 November at 09:00 UTC. At scoring on 28 November at 09:00, its estimate was pending and two of its three contacts were status requests. The model scored it at 56.2%. A callback request on 29 November brought the review count to four. The original score stays fixed. The claim is due on 3 December at 09:00 UTC.

### What changes with review capacity?

The default is 25% of 154 test claims, rounded up to 39. Each ranking gets the same number of slots. The confusion matrix treats selection for review as the model's positive prediction. The last column shows how many late claims the rule selected.

| Slots | Selected late (TP) | Selected on time (FP) | Missed late (FN) | Outside list on time (TN) | Model precision | Model recall | Rule hits |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 20 | 11 | 9 | 25 | 109 | 55.0% | 30.6% | 3 |
| **39** | **17** | **22** | **19** | **96** | **43.6%** | **47.2%** | **7** |
| 60 | 23 | 37 | 13 | 81 | 38.3% | 63.9% | 11 |

**Precision** asks how many selected claims were late (17/39, compared with 7/39 for the rule). **Recall** asks how many of all late claims were selected (17/36). More slots catch more late cases, with more on-time cases to review. Finding ten additional late claims at 39 slots does not establish that intervention would have prevented ten delays.

### Why is there a separate cutoff?

Of 61 open claims, 17 are overdue and 15 need a score. The cutoff applies only to the other 29. The published threshold comes from the 94th highest training score, displayed as 24.8%. It flags 12 open claims. A 50% threshold flags three. This control leaves the historical test rankings and published KPIs unchanged.

See the [model report](../data/synthetic/model_evaluation.json), [scoring and ranking code](../data/generator/risk_model.py) and [reproduction steps](../data/README.md). The synthetic results illustrate a staffing trade-off. Validate on representative historical claims before estimating production performance.

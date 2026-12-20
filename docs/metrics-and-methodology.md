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

The generator freezes repair-estimate status, contacts and status requests 48 hours after intimation. It fits a logistic regression on 373 training cases and evaluates 154 later cases, including 36 breaches. The exercise ranks the top 39 under a 25% review capacity. The model selected 17 breaches and the baseline selected seven in that synthetic holdout. These results do not estimate real-world impact. Review the [model report](../data/synthetic/model_evaluation.json) for dates and threshold.

CLM-1042 was intimated on 26 November at 09:00 UTC. The estimate event at 10:00 marked the document pending. Three contacts were available by 28 November at 09:00. A callback request on 29 November brought the total to four. Including the fourth in the original features would leak later evidence. The deadline is 3 December at 09:00 UTC.

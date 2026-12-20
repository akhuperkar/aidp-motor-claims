# Five reviewed relationships

Filter every table to the same release and UTC snapshot. These one-to-many joins let a reviewer follow a portfolio signal down to a single claim. Reconcile counts at the original grain before expanding the next edge.

| From | To | Join keys | Check |
|---|---|---|---|
| Portfolio | Branch | `FIXTURE_ID`, `AS_OF` | One snapshot covers many branches. Add the branch counts once and reconcile them to the portfolio. |
| Portfolio | Weekly intake | `FIXTURE_ID`, `AS_OF` | One snapshot covers many intake weeks and branches. Aggregate cohort counts before comparing them with the portfolio. |
| Portfolio | Action register | `FIXTURE_ID`, `AS_OF` | The register includes eligible claims only. Joining it to the portfolio repeats portfolio counts. |
| Branch | Weekly intake | `FIXTURE_ID`, `AS_OF`, `BRANCH` | A branch has several weekly intake cohorts. Aggregate the cohorts before comparing them with branch totals. |
| Branch | Action register | `FIXTURE_ID`, `AS_OF`, `BRANCH` | The branch supplies the open denominator. Each eligible claim carries evidence. Never sum repeated branch counts after a case join. |

The [reviewed model](reviewed-model.json) records a discovery confidence of 0.99 for each proposed relationship. This score describes the discovery step. Verify cardinality and totals again on each dataset.

For Pune, start from 16 open claims in branch operations. The six at-risk cases account for half of the 12 across the portfolio. Locate five pending estimates in those six records. Never sum repeated branch totals across the claim rows.

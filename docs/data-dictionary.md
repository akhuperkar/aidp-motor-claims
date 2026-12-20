# Data dictionary

| Input | Grain and key | Meaning |
|---|---|---|
| fast_track_events.csv | event_id | Claim intimation, pending document, receipt and closure. A replay tests exact duplicate handling. |
| genesys_contacts.csv | interaction_id | Contact time, channel, reason and synthetic summary. An unmatched contact tests quarantine. |
| policy_snapshot.csv | policy_id | Product, coverage and sales channel. Multiple claims may share a policy. |
| gold_claim_features.csv | claim_id | Frozen features and scores, current status, due time, model cohort and maturity. Used to check the reconstruction. |
| quality_checks.json | release | Seed, input digests, expected counts and reference case |
| model_evaluation.json | model run | Features, split dates, selected threshold and holdout results |

## From events to measures

Silver deduplicates exact event and contact repeats. A conflicting identity stops the build. Filter by the UTC snapshot, join through claim_id and policy_id and separate unlinked contacts. Aggregate contact histories before combining measures. One claim can have several events and several contacts.

| Output | Grain | Use |
|---|---|---|
| Silver claim_snapshot | Claim per release | Reconstruct early features and current facts independently |
| Gold executive_kpis | Snapshot | Total intake and open backlog |
| Branch operations | Snapshot and branch | Denominator for a branch rate |
| Intake week | Monday and branch within snapshot | Cohort trends and matured outcomes |
| Action register | Eligible open claim within snapshot | Queue rank, case, estimated follow-up and evidence reference |
| Serving claim_evidence | Claim | Exact-ID case summary |
| Serving claim_timeline | Evidence event | Source ID, time, kind, text and cutoff flag |
| release_status | Layer and release | Gate readers on the accepted fixture |

The [ontology model](../ontology/reviewed-model.json) enumerates the published column names, key fields and relationships. A risk band is an operational priority label. It says nothing about fraud, claim validity or settlement.

# Entity grain

All rows share fixture and AS_OF. These two fields are the snapshot key.

| Entity | Gold table | Additional key | Rows |
|---|---|---|---:|
| Portfolio | MC_JC01_KPIS | None | 1 |
| Branch | MC_JC01_BRANCH | BRANCH | 6 |
| Intake | MC_JC01_INTAKE_WEEK | INTAKE_WEEK and BRANCH | 81 |
| Eligible claim | MC_JC01_ACTION_REGISTER | CLAIM_ID | 53 |

See [the reviewed model](reviewed-model.json) for field lists. Risk status is a classification. Repair event IDs point to evidence. The notebook expands these contextual nodes without adding new physical ontology tables.

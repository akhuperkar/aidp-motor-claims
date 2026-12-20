# From source records to a handler decision

![Juniper Coast architecture](../media/architecture/journey.png)

One release supports two questions. Analytics asks which branch has the greatest concentration of risk. The handler asks what happened to one claim and which procedure applies. Each question has a different data grain.

```mermaid
flowchart TD
  A[Claim events, contacts and policies] --> B[Bronze]
  M[Offline score export and manifests] --> B
  B --> C[Silver timeline and claim snapshot]
  C --> D[Gold KPIs, branches, intake and queue]
  D --> E[Lakehouse publication]
  D --> F[Agent serving tables]
  E --> G[Oracle Analytics]
  E --> H[Enriched ontology]
  H --> I[Deep Insights in Agent Hub]
  E --> J[Custom Spark graph]
  H -. reviewed relationships .-> J
  F --> K[Claims Evidence]
  D --> K
  L[DEMO-OPS-07 procedure] --> P[Policy Research]
  K --> Q[Triage supervisor]
  P --> Q
  Q --> R[Handler reviews simulated follow-up]
```

The first path publishes four Gold tables from AIDP to Autonomous AI Lakehouse. OAC reads the daily snapshot. The ontology assigns business meaning to the keys and measures. Deep Insights uses those definitions for natural-language analysis. The Spark explorer combines a reviewed model snapshot with live Gold reads. It is a custom visualisation.

The second path exposes a narrow summary and timeline for parameterised SQL tools. A portfolio tool reads a verified Gold row. The chart tool turns those counts into an OAChart component. A separate executor retrieves policy passages. The supervisor assembles the evidence into a handler report and waits for a decision.

## Boundaries

- The fixture generator computes the synthetic model offline. The Spark pipeline verifies the score export against reconstructed features and dates. It does not retrain a production model.
- A new Bronze run puts downstream status markers into PREPARING. Tools require READY and the matching fixture. Lakehouse publication checks target contents separately. Refresh OAC caches only after readback.
- The offline app is a self-contained prototype. The screen recordings show a separate, working cloud implementation, followed by an external Chat client. No live service credentials ship here.
- Decisions are conversation-local simulations. A production workflow would require authenticated write tools, independent authorisation, a durable approval record and replay protection.

[Metrics](metrics-and-methodology.md) · [Data dictionary](data-dictionary.md) · [Build it](user-guide.md)

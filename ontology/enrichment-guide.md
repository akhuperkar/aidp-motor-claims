# From Gold tables to the motor claims ontology

1. Verify notebook 05 and the four [Gold row counts](entities.md) in the external catalog. Use the same authorised reader and snapshot that the agent will see.
2. In Workbench open Ontologies and choose Create. Select discovery from catalog data, name the ontology Juniper Coast Motor Claims and keep the generated namespace unique. Use a separate demo object.
3. Select the four MC_JC01 tables in the Gold schema. Upload [the glossary](business-glossary.csv) with Term and Definition columns. Check the table names after configuration. Review the selected sources before starting discovery.
4. Wait for enrichment to complete. Inspect Summary, Columns and Joins for each source. Verify UTC timestamps, the distinction between scores and counts, unique entity keys and the snapshot scope. Remove inferred joins on measures or event descriptions. Review all five [relationships](relationships.md) and confirm cardinality with the actual data.
5. Save and deploy the reviewed ontology. Confirm a deployment time and open it again. A status of Enriched alone is insufficient. If processing stalls, check discovery settings and source visibility, preserve the operation reference and inspect the reported failure before retrying.
6. Run [07](../notebooks/07_ontology_explorer.ipynb) after 05. Maximise the HTML output. Expand Branches, select Pune, then Claim review, CLM-1042 and the pending estimate event. Verify FT-1042-02 and four contacts. The graph is custom notebook HTML. It combines the reviewed model with verified reads from the four tables. It does not automatically rediscover an edited ontology. Update the embedded definitions when the model changes.

![Reviewed join](../media/screenshots/enrichment.png)

![Claim evidence path](../media/screenshots/graph.png)

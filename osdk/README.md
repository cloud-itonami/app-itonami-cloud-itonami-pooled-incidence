<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-pooled-incidence — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-pooled-i-v1`
- **Display Name**: POOLED-INCIDENCE Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `pooledIncidenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `pooledIncidenceToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `PooledIncidenceSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (POOLED-INCIDENCE).
- `PooledIncidenceConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `PooledIncidenceCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting POOLED-INCIDENCE concepts to external registries.
- `PooledIncidenceReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for POOLED-INCIDENCE.

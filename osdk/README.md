<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hospitality — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hospitality-v1`
- **Display Name**: Hospitality Actor Roster & Resource Flow
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hospitalityActorRosterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hospitalityActorRosterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ActorRosterEntry` (PK: `entityId`) — A single actor (hotel chain, OTA, association, or individual property) registered in the hospitality roster.
- `OwnershipEdge` (PK: `edgeId`) — Directed edge representing ownership or affiliation between two roster actors.
- `ResourceFlowRecord` (PK: `flowId`) — An emitted resource-flow data point (revenue, room-nights, headcount, occupancy) for an actor.
- `RosterSnapshot` (PK: `snapshotId`) — An immutable point-in-time capture of the full actor roster.
- `SyncRun` (PK: `runId`) — A single execution of the roster synchronisation pipeline.

export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hospitality" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hospitality-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hospitalityactorroster" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHospitality" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hospitality Actor Roster & Resource Flow" as const;
export const ONTOLOGY_SUMMARY = "Registry ontology for hotel-chain, OTA, industry-association and individual-property actors with emitted resource-flow records (revenue, room-nights, headcount, occupancy)." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hospitalityActorRosterToRepositoryAnchor",
    "fromObject": "ActorRosterEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hospitalityActorRosterToCanonicalParent",
    "fromObject": "ActorRosterEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hospitality-actor-roster-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorRosterEntry": "entityId",
  "OwnershipEdge": "edgeId",
  "ResourceFlowRecord": "flowId",
  "RosterSnapshot": "snapshotId",
  "SyncRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "capture-roster-snapshot": {
    "objectType": "RosterSnapshot",
    "primaryKey": "snapshotId"
  },
  "deactivate-roster-entry": {
    "objectType": "ActorRosterEntry",
    "primaryKey": "entityId"
  },
  "emit-resource-flow": {
    "objectType": "ResourceFlowRecord",
    "primaryKey": "flowId"
  },
  "promote-actor-from-source": {
    "objectType": "ActorRosterEntry",
    "primaryKey": "entityId"
  },
  "trigger-roster-sync": {
    "objectType": "SyncRun",
    "primaryKey": "runId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

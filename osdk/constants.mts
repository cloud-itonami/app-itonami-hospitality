export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hospitality" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hospitality-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hospitalityactorroster" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHospitality" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hospitality Actor Roster" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the registry and resource-flow emitter that tracks hotel-chain, OTA, industry-association and individual-property actors and emits revenue, room-nights, headcount and occupancy flow recor" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ResourceFlowRecord": "flowId",
  "OwnershipEdge": "edgeId",
  "SyncRun": "runId",
  "RosterSnapshot": "snapshotId"
} as const;
export const ACTION_BINDINGS = {
  "promote-actor-from-source": {
    "objectType": "ActorRosterEntry",
    "primaryKey": "entityId"
  },
  "emit-resource-flow": {
    "objectType": "ResourceFlowRecord",
    "primaryKey": "flowId"
  },
  "deactivate-roster-entry": {
    "objectType": "ActorRosterEntry",
    "primaryKey": "entityId"
  },
  "trigger-roster-sync": {
    "objectType": "SyncRun",
    "primaryKey": "runId"
  },
  "capture-roster-snapshot": {
    "objectType": "RosterSnapshot",
    "primaryKey": "snapshotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

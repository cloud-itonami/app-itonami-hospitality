import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hospitality under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorRosterEntry = defineObject({
  apiName: "ActorRosterEntry",
  displayName: "Actor Roster Entry",
  pluralDisplayName: "Actor Roster Entrys",
  description: "A single actor record in the hospitality roster, promoted from the yadoya catalogue or the minpaku OSM set.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorCategory: str(),
    isicCode: str(),
    promotedFromSource: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    runId: str(),
    edgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceFlowRecord = defineObject({
  apiName: "ResourceFlowRecord",
  displayName: "Resource Flow Record",
  pluralDisplayName: "Resource Flow Records",
  description: "An emitted resource-flow record about an actor, covering revenue, room-nights, headcount or occupancy metrics.",
  primaryKeyPropertyApiName: "flowId",
  titlePropertyApiName: "flowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flowId: str(),
    flowType: str(),
    metricValue: dbl(),
    measurementPeriod: str(),
    emissionTimestamp: ts(),
    isVerified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipEdge = defineObject({
  apiName: "OwnershipEdge",
  displayName: "Ownership Edge",
  pluralDisplayName: "Ownership Edges",
  description: "A directed edge in the ownership graph connecting actors to legal entities or other actors.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    edgeType: str(),
    ownershipSharePercent: dbl(),
    establishedTimestamp: ts(),
    isControlling: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSyncRun = defineObject({
  apiName: "SyncRun",
  displayName: "Sync Run",
  pluralDisplayName: "Sync Runs",
  description: "A single execution of the roster sync pipeline that ingests actor data from upstream sources.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    sourceSystem: str(),
    recordsProcessed: int(),
    recordsInserted: int(),
    startedAt: ts(),
    completedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRosterSnapshot = defineObject({
  apiName: "RosterSnapshot",
  displayName: "Roster Snapshot",
  pluralDisplayName: "Roster Snapshots",
  description: "A point-in-time snapshot of the full actor roster for audit and comparison purposes.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    snapshotTimestamp: ts(),
    totalActorCount: int(),
    activeActorCount: int(),
    snapshotFormat: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorRosterEntryHasResourceFlow = defineLink({
  apiName: "actorRosterEntryHasResourceFlow",
  one: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "resourceFlows",
      displayName: "resourceFlows",
      pluralDisplayName: "resourceFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowRecord,
    metadata: {
      apiName: "actorRosterEntry",
      displayName: "actorRosterEntry",
      pluralDisplayName: "actorRosterEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorRosterEntryHasOwnershipEdge = defineLink({
  apiName: "actorRosterEntryHasOwnershipEdge",
  one: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "ownershipEdges",
      displayName: "ownershipEdges",
      pluralDisplayName: "ownershipEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "actorRosterEntry",
      displayName: "actorRosterEntry",
      pluralDisplayName: "actorRosterEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSyncRunProducedRosterSnapshot = defineLink({
  apiName: "syncRunProducedRosterSnapshot",
  one: {
    object: objSyncRun,
    metadata: {
      apiName: "rosterSnapshots",
      displayName: "rosterSnapshots",
      pluralDisplayName: "rosterSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRosterSnapshot,
    metadata: {
      apiName: "syncRun",
      displayName: "syncRun",
      pluralDisplayName: "syncRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkSyncRunProcessedActorRosterEntry = defineLink({
  apiName: "syncRunProcessedActorRosterEntry",
  one: {
    object: objSyncRun,
    metadata: {
      apiName: "processedActorRosterEntries",
      displayName: "processedActorRosterEntries",
      pluralDisplayName: "processedActorRosterEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "syncRun",
      displayName: "syncRun",
      pluralDisplayName: "syncRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkOwnershipEdgeBridgesActorRosterEntry = defineLink({
  apiName: "ownershipEdgeBridgesActorRosterEntry",
  one: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "bridgedActorRosterEntries",
      displayName: "bridgedActorRosterEntries",
      pluralDisplayName: "bridgedActorRosterEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "ownershipEdge",
      displayName: "ownershipEdge",
      pluralDisplayName: "ownershipEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const actionPromoteActorFromSource = defineCreateObjectAction({
  objectType: objActorRosterEntry,
  apiName: "promote-actor-from-source",
  displayName: "Promote Actor From Source",
  description: "Promote a new actor into the roster from an upstream catalogue (yadoya or minpaku), setting the promotedFromSource field and marking the entry as active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorCategory: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitResourceFlow = defineCreateObjectAction({
  objectType: objResourceFlowRecord,
  apiName: "emit-resource-flow",
  displayName: "Emit Resource Flow",
  description: "Create a new resource-flow record for an actor, specifying flow type, metric value and measurement period.",
  status: "active",
  parameterConfiguration: {
    flowId: reqStr(),
    flowType: reqStr(),
    metricValue: reqDbl(),
    measurementPeriod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRosterEntry = defineCreateObjectAction({
  objectType: objActorRosterEntry,
  apiName: "deactivate-roster-entry",
  displayName: "Deactivate Roster Entry",
  description: "Mark an actor roster entry as inactive, halting further flow emissions for that actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorCategory: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerRosterSync = defineCreateObjectAction({
  objectType: objSyncRun,
  apiName: "trigger-roster-sync",
  displayName: "Trigger Roster Sync",
  description: "Initiate a new sync run against an upstream source system, creating a SyncRun record with startedAt set to the current time.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    sourceSystem: reqStr(),
    recordsProcessed: reqInt(),
    recordsInserted: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureRosterSnapshot = defineCreateObjectAction({
  objectType: objRosterSnapshot,
  apiName: "capture-roster-snapshot",
  displayName: "Capture Roster Snapshot",
  description: "Take a point-in-time snapshot of the current actor roster, recording total and active actor counts.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalActorCount: reqInt(),
    activeActorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

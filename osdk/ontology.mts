import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorRosterEntry = defineObject({
  apiName: "ActorRosterEntry",
  displayName: "Actor Roster Entry",
  pluralDisplayName: "Actor Roster Entrys",
  description: "A single actor (hotel chain, OTA, association, or individual property) registered in the hospitality roster.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorCategory: str(),
    isicCode: str(),
    active: bool(),
    promotedAt: ts(),
    lastSyncedAt: ts(),
    snapshotId: str(),
    edgeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipEdge = defineObject({
  apiName: "OwnershipEdge",
  displayName: "Ownership Edge",
  pluralDisplayName: "Ownership Edges",
  description: "Directed edge representing ownership or affiliation between two roster actors.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    edgeType: str(),
    confidence: dbl(),
    sourceSystem: str(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceFlowRecord = defineObject({
  apiName: "ResourceFlowRecord",
  displayName: "Resource Flow Record",
  pluralDisplayName: "Resource Flow Records",
  description: "An emitted resource-flow data point (revenue, room-nights, headcount, occupancy) for an actor.",
  primaryKeyPropertyApiName: "flowId",
  titlePropertyApiName: "flowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flowId: str(),
    flowMetric: str(),
    metricValue: dbl(),
    periodStart: ts(),
    periodEnd: ts(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRosterSnapshot = defineObject({
  apiName: "RosterSnapshot",
  displayName: "Roster Snapshot",
  pluralDisplayName: "Roster Snapshots",
  description: "An immutable point-in-time capture of the full actor roster.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    capturedAt: ts(),
    entryCount: int(),
    isComplete: bool(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSyncRun = defineObject({
  apiName: "SyncRun",
  displayName: "Sync Run",
  pluralDisplayName: "Sync Runs",
  description: "A single execution of the roster synchronisation pipeline.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    recordsProcessed: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorHasOwnershipEdge = defineLink({
  apiName: "actorHasOwnershipEdge",
  one: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "sourceActor",
      displayName: "sourceActor",
      pluralDisplayName: "sourceActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorEmitsResourceFlow = defineLink({
  apiName: "actorEmitsResourceFlow",
  one: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "emittedFlows",
      displayName: "emittedFlows",
      pluralDisplayName: "emittedFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowRecord,
    metadata: {
      apiName: "sourceActor",
      displayName: "sourceActor",
      pluralDisplayName: "sourceActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSyncRunProducedSnapshot = defineLink({
  apiName: "syncRunProducedSnapshot",
  one: {
    object: objSyncRun,
    metadata: {
      apiName: "producedSnapshots",
      displayName: "producedSnapshots",
      pluralDisplayName: "producedSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRosterSnapshot,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkSnapshotContainsActor = defineLink({
  apiName: "snapshotContainsActor",
  one: {
    object: objRosterSnapshot,
    metadata: {
      apiName: "capturedEntries",
      displayName: "capturedEntries",
      pluralDisplayName: "capturedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "capturedBySnapshot",
      displayName: "capturedBySnapshot",
      pluralDisplayName: "capturedBySnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkOwnershipEdgeLinksActorPair = defineLink({
  apiName: "ownershipEdgeLinksActorPair",
  one: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "targetActor",
      displayName: "targetActor",
      pluralDisplayName: "targetActor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "originatingEdge",
      displayName: "originatingEdge",
      pluralDisplayName: "originatingEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hospitalityActorRosterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hospitalityActorRosterGovernedRecords",
      displayName: "hospitalityActorRosterGovernedRecords",
      pluralDisplayName: "hospitalityActorRosterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hospitalityActorRosterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hospitalityActorRosterDomainItems",
      displayName: "hospitalityActorRosterDomainItems",
      pluralDisplayName: "hospitalityActorRosterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRosterEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCaptureRosterSnapshot = defineCreateObjectAction({
  objectType: objRosterSnapshot,
  apiName: "capture-roster-snapshot",
  displayName: "Capture Roster Snapshot",
  description: "Creates an immutable point-in-time snapshot of the current actor roster with a validation digest.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    capturedAt: reqTs(),
    entryCount: reqInt(),
    isComplete: reqBool(),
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
  description: "Sets the active flag to false on a roster entry, removing it from active promotion pipelines.",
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
  description: "Emits a new resource-flow record (revenue, room-nights, headcount, or occupancy) for a roster actor.",
  status: "active",
  parameterConfiguration: {
    flowId: reqStr(),
    flowMetric: reqStr(),
    metricValue: reqDbl(),
    periodStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteActorFromSource = defineCreateObjectAction({
  objectType: objActorRosterEntry,
  apiName: "promote-actor-from-source",
  displayName: "Promote Actor From Source",
  description: "Promotes a new actor into the roster from the yadoya catalogue or minpaku OSM source set.",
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
  description: "Initiates a new roster synchronisation run against upstream source systems.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActorRosterEntry } from './ActorRosterEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OwnershipEdge {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'confidence'
    | 'createdAt'
    | 'edgeId'
    | 'edgeType'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceSystem'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceActor: $SingleLinkAccessor<ActorRosterEntry>;
    readonly targetActor: ActorRosterEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Confidence'
     */
    readonly confidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdgeId'
     */
    readonly edgeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EdgeType'
     */
    readonly edgeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceSystem'
     */
    readonly sourceSystem: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OwnershipEdge, OwnershipEdge.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OwnershipEdge.Props = keyof OwnershipEdge.Props,
  > = $Osdk.Instance<OwnershipEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OwnershipEdge.Props = keyof OwnershipEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OwnershipEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OwnershipEdge';
  primaryKeyApiName: 'edgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OwnershipEdge.ObjectSet;
    props: OwnershipEdge.Props;
    linksType: OwnershipEdge.Links;
    strictProps: OwnershipEdge.StrictProps;
    requiredProps: 'edgeId';
    apiName: 'OwnershipEdge';
    description: 'Directed edge representing ownership or affiliation between two roster actors.';
    displayName: 'Ownership Edge';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      sourceActor: $ObjectMetadata.Link<ActorRosterEntry, false>;
      targetActor: $ObjectMetadata.Link<ActorRosterEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'edgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Confidence'
       */
      confidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeId'
       */
      edgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeType'
       */
      edgeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceSystem'
       */
      sourceSystem: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OwnershipEdge';
    status: 'ACTIVE';
    titleProperty: 'edgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const OwnershipEdge = {
  type: 'object',
  apiName: 'OwnershipEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'edgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OwnershipEdge',
  },
} satisfies OwnershipEdge & { internalDoNotUseMetadata: { rid: string } } as OwnershipEdge;

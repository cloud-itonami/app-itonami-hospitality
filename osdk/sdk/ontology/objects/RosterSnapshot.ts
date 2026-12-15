import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SyncRun } from './SyncRun.js';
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

export namespace RosterSnapshot {
  export type PropertyKeys =
    | 'activeActorCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'runId'
    | 'snapshotFormat'
    | 'snapshotId'
    | 'snapshotTimestamp'
    | 'totalActorCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly syncRun: $SingleLinkAccessor<SyncRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveActorCount'
     */
    readonly activeActorCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotFormat'
     */
    readonly snapshotFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SnapshotTimestamp'
     */
    readonly snapshotTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalActorCount'
     */
    readonly totalActorCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RosterSnapshot, RosterSnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RosterSnapshot.Props = keyof RosterSnapshot.Props,
  > = $Osdk.Instance<RosterSnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RosterSnapshot.Props = keyof RosterSnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RosterSnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RosterSnapshot';
  primaryKeyApiName: 'snapshotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RosterSnapshot.ObjectSet;
    props: RosterSnapshot.Props;
    linksType: RosterSnapshot.Links;
    strictProps: RosterSnapshot.StrictProps;
    requiredProps: 'snapshotId';
    apiName: 'RosterSnapshot';
    description: 'A point-in-time snapshot of the full actor roster for audit and comparison purposes.';
    displayName: 'Roster Snapshot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      syncRun: $ObjectMetadata.Link<SyncRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'snapshotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveActorCount'
       */
      activeActorCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotFormat'
       */
      snapshotFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotTimestamp'
       */
      snapshotTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalActorCount'
       */
      totalActorCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.RosterSnapshot';
    status: 'ACTIVE';
    titleProperty: 'snapshotId';
    type: 'object';
    visibility: undefined;
  };
}

export const RosterSnapshot = {
  type: 'object',
  apiName: 'RosterSnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'snapshotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RosterSnapshot',
  },
} satisfies RosterSnapshot & { internalDoNotUseMetadata: { rid: string } } as RosterSnapshot;

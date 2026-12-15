import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureRosterSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeActorCount: {
      displayName: 'ActiveActorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotFormat: {
      displayName: 'SnapshotFormat';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalActorCount: {
      displayName: 'TotalActorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Take a point-in-time snapshot of the current actor roster, recording total and active actor counts.
   */
  export interface Params {
    readonly activeActorCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotFormat?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalActorCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Take a point-in-time snapshot of the current actor roster, recording total and active actor counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureRosterSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureRosterSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Take a point-in-time snapshot of the current actor roster, recording total and active actor counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeActorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotFormat]
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} totalActorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureRosterSnapshot extends ActionDefinition<captureRosterSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureRosterSnapshot';
    description: 'Take a point-in-time snapshot of the current actor roster, recording total and active actor counts.';
    displayName: 'Capture Roster Snapshot';
    modifiedEntities: {
      RosterSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureRosterSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-roster-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-roster-snapshot';

    signatures: captureRosterSnapshot.Signatures;
  };
  apiName: 'captureRosterSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-roster-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureRosterSnapshot: captureRosterSnapshot = {
  apiName: 'captureRosterSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-roster-snapshot',
  osdkMetadata: $osdkMetadata,
};

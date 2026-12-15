import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerRosterSync {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordsInserted: {
      displayName: 'RecordsInserted';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    recordsProcessed: {
      displayName: 'RecordsProcessed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceSystem: {
      displayName: 'SourceSystem';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiate a new sync run against an upstream source system, creating a SyncRun record with startedAt set to the current time.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordsInserted: ActionParam.PrimitiveType<'integer'>;

    readonly recordsProcessed: ActionParam.PrimitiveType<'integer'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly sourceSystem: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new sync run against an upstream source system, creating a SyncRun record with startedAt set to the current time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerRosterSync.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerRosterSync.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new sync run against an upstream source system, creating a SyncRun record with startedAt set to the current time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"integer">} recordsInserted
 * @param {ActionParam.PrimitiveType<"integer">} recordsProcessed
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} sourceSystem
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerRosterSync extends ActionDefinition<triggerRosterSync.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerRosterSync';
    description: 'Initiate a new sync run against an upstream source system, creating a SyncRun record with startedAt set to the current time.';
    displayName: 'Trigger Roster Sync';
    modifiedEntities: {
      SyncRun: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerRosterSync.ParamsDefinition;
    rid: 'ri.action.trigger-roster-sync';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-roster-sync';

    signatures: triggerRosterSync.Signatures;
  };
  apiName: 'triggerRosterSync';
  type: 'action';
  unsanitizedApiName: 'trigger-roster-sync';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerRosterSync: triggerRosterSync = {
  apiName: 'triggerRosterSync',
  type: 'action',
  unsanitizedApiName: 'trigger-roster-sync',
  osdkMetadata: $osdkMetadata,
};

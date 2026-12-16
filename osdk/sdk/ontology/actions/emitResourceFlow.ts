import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitResourceFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowId: {
      displayName: 'FlowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowMetric: {
      displayName: 'FlowMetric';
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
    metricValue: {
      displayName: 'MetricValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    periodEnd: {
      displayName: 'PeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    periodStart: {
      displayName: 'PeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Emits a new resource-flow record (revenue, room-nights, headcount, or occupancy) for a roster actor.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowId: ActionParam.PrimitiveType<'string'>;

    readonly flowMetric: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly metricValue: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly periodEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly periodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits a new resource-flow record (revenue, room-nights, headcount, or occupancy) for a roster actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitResourceFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitResourceFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits a new resource-flow record (revenue, room-nights, headcount, or occupancy) for a roster actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowId
 * @param {ActionParam.PrimitiveType<"string">} flowMetric
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} metricValue
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [periodEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} periodStart
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitResourceFlow extends ActionDefinition<emitResourceFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitResourceFlow';
    description: 'Emits a new resource-flow record (revenue, room-nights, headcount, or occupancy) for a roster actor.';
    displayName: 'Emit Resource Flow';
    modifiedEntities: {
      ResourceFlowRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: emitResourceFlow.ParamsDefinition;
    rid: 'ri.action.emit-resource-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-resource-flow';

    signatures: emitResourceFlow.Signatures;
  };
  apiName: 'emitResourceFlow';
  type: 'action';
  unsanitizedApiName: 'emit-resource-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitResourceFlow: emitResourceFlow = {
  apiName: 'emitResourceFlow',
  type: 'action',
  unsanitizedApiName: 'emit-resource-flow',
  osdkMetadata: $osdkMetadata,
};

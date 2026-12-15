import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeObservationPool {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: false;
      type: 'string';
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
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    poolEnd: {
      displayName: 'PoolEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    poolLabel: {
      displayName: 'PoolLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poolStart: {
      displayName: 'PoolStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalObservations: {
      displayName: 'TotalObservations';
      multiplicity: false;
      nullable: true;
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
   * Finalize the observation window for a pool, preventing further event admissions and triggering estimate computation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly poolEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly poolLabel: ActionParam.PrimitiveType<'string'>;

    readonly poolStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalObservations?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize the observation window for a pool, preventing further event admissions and triggering estimate computation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeObservationPool.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeObservationPool.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize the observation window for a pool, preventing further event admissions and triggering estimate computation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [memberCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} poolEnd
 * @param {ActionParam.PrimitiveType<"string">} poolLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} poolStart
 * @param {ActionParam.PrimitiveType<"integer">} [totalObservations]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeObservationPool extends ActionDefinition<closeObservationPool.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeObservationPool';
    description: 'Finalize the observation window for a pool, preventing further event admissions and triggering estimate computation.';
    displayName: 'Close Observation Pool';
    modifiedEntities: {
      ObservationPool: {
        created: true;
        modified: false;
      };
    };
    parameters: closeObservationPool.ParamsDefinition;
    rid: 'ri.action.close-observation-pool';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-observation-pool';

    signatures: closeObservationPool.Signatures;
  };
  apiName: 'closeObservationPool';
  type: 'action';
  unsanitizedApiName: 'close-observation-pool';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeObservationPool: closeObservationPool = {
  apiName: 'closeObservationPool',
  type: 'action',
  unsanitizedApiName: 'close-observation-pool',
  osdkMetadata: $osdkMetadata,
};

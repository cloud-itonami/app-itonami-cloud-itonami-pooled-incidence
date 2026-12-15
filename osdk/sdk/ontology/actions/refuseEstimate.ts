import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refuseEstimate {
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
    poolSizeAtRefusal: {
      displayName: 'PoolSizeAtRefusal';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    refusalCode: {
      displayName: 'RefusalCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refusalNarrative: {
      displayName: 'RefusalNarrative';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refusalTimestamp: {
      displayName: 'RefusalTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Issue a formal refusal to produce an incidence estimate when the pool cannot honestly support the question.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly poolSizeAtRefusal?: ActionParam.PrimitiveType<'integer'> | null;

    readonly refusalCode: ActionParam.PrimitiveType<'string'>;

    readonly refusalNarrative: ActionParam.PrimitiveType<'string'>;

    readonly refusalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a formal refusal to produce an incidence estimate when the pool cannot honestly support the question.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refuseEstimate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refuseEstimate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a formal refusal to produce an incidence estimate when the pool cannot honestly support the question.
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
 * @param {ActionParam.PrimitiveType<"integer">} [poolSizeAtRefusal]
 * @param {ActionParam.PrimitiveType<"string">} refusalCode
 * @param {ActionParam.PrimitiveType<"string">} refusalNarrative
 * @param {ActionParam.PrimitiveType<"timestamp">} refusalTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refuseEstimate extends ActionDefinition<refuseEstimate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refuseEstimate';
    description: 'Issue a formal refusal to produce an incidence estimate when the pool cannot honestly support the question.';
    displayName: 'Refuse Incidence Estimate';
    modifiedEntities: {
      RefusalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: refuseEstimate.ParamsDefinition;
    rid: 'ri.action.refuse-estimate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refuse-estimate';

    signatures: refuseEstimate.Signatures;
  };
  apiName: 'refuseEstimate';
  type: 'action';
  unsanitizedApiName: 'refuse-estimate';
  osdkMetadata: typeof $osdkMetadata;
}

export const refuseEstimate: refuseEstimate = {
  apiName: 'refuseEstimate',
  type: 'action',
  unsanitizedApiName: 'refuse-estimate',
  osdkMetadata: $osdkMetadata,
};

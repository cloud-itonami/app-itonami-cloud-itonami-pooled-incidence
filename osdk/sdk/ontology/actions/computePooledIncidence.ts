import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computePooledIncidence {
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
    isRefused: {
      displayName: 'IsRefused';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lowerBound: {
      displayName: 'LowerBound';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pointEstimate: {
      displayName: 'PointEstimate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    refusalReason: {
      displayName: 'RefusalReason';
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
    upperBound: {
      displayName: 'UpperBound';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Calculate a pooled incidence estimate from the observation pool data, delegating statistical truth to kotoba-lang/dynamics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRefused?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lowerBound: ActionParam.PrimitiveType<'double'>;

    readonly pointEstimate: ActionParam.PrimitiveType<'double'>;

    readonly refusalReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upperBound: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculate a pooled incidence estimate from the observation pool data, delegating statistical truth to kotoba-lang/dynamics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computePooledIncidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computePooledIncidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculate a pooled incidence estimate from the observation pool data, delegating statistical truth to kotoba-lang/dynamics.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isRefused]
 * @param {ActionParam.PrimitiveType<"double">} lowerBound
 * @param {ActionParam.PrimitiveType<"double">} pointEstimate
 * @param {ActionParam.PrimitiveType<"string">} [refusalReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} upperBound
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computePooledIncidence extends ActionDefinition<computePooledIncidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computePooledIncidence';
    description: 'Calculate a pooled incidence estimate from the observation pool data, delegating statistical truth to kotoba-lang/dynamics.';
    displayName: 'Compute Pooled Incidence';
    modifiedEntities: {
      IncidenceEstimate: {
        created: true;
        modified: false;
      };
    };
    parameters: computePooledIncidence.ParamsDefinition;
    rid: 'ri.action.compute-pooled-incidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-pooled-incidence';

    signatures: computePooledIncidence.Signatures;
  };
  apiName: 'computePooledIncidence';
  type: 'action';
  unsanitizedApiName: 'compute-pooled-incidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const computePooledIncidence: computePooledIncidence = {
  apiName: 'computePooledIncidence',
  type: 'action',
  unsanitizedApiName: 'compute-pooled-incidence',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updatePastureCondition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRestPeriod: {
      displayName: 'LastRestPeriod';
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
    vegetationScore: {
      displayName: 'VegetationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Update the vegetation score and rest-period tracking for a pasture.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRestPeriod: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vegetationScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the vegetation score and rest-period tracking for a pasture.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePastureCondition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePastureCondition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the vegetation score and rest-period tracking for a pasture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRestPeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} vegetationScore
 */
export interface updatePastureCondition extends ActionDefinition<updatePastureCondition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePastureCondition';
    description: 'Update the vegetation score and rest-period tracking for a pasture.';
    displayName: 'Update Pasture Condition';
    modifiedEntities: {
      Pasture: {
        created: true;
        modified: false;
      };
    };
    parameters: updatePastureCondition.ParamsDefinition;
    rid: 'ri.action.update-pasture-condition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-pasture-condition';

    signatures: updatePastureCondition.Signatures;
  };
  apiName: 'updatePastureCondition';
  type: 'action';
  unsanitizedApiName: 'update-pasture-condition';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePastureCondition: updatePastureCondition = {
  apiName: 'updatePastureCondition',
  type: 'action',
  unsanitizedApiName: 'update-pasture-condition',
  osdkMetadata: $osdkMetadata,
};

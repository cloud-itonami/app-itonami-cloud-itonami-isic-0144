import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHusbandryBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityType: {
      displayName: 'ActivityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchDate: {
      displayName: 'BatchDate';
      multiplicity: false;
      nullable: false;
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityProcessed: {
      displayName: 'QuantityProcessed';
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
   * Record a new husbandry batch (feeding, shearing, breeding, or health-check) against a flock.
   */
  export interface Params {
    readonly activityType: ActionParam.PrimitiveType<'string'>;

    readonly batchDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityProcessed: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new husbandry batch (feeding, shearing, breeding, or health-check) against a flock.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHusbandryBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHusbandryBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new husbandry batch (feeding, shearing, breeding, or health-check) against a flock.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityType
 * @param {ActionParam.PrimitiveType<"timestamp">} batchDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"integer">} quantityProcessed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logHusbandryBatch extends ActionDefinition<logHusbandryBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHusbandryBatch';
    description: 'Record a new husbandry batch (feeding, shearing, breeding, or health-check) against a flock.';
    displayName: 'Log Husbandry Batch';
    modifiedEntities: {
      HusbandryBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logHusbandryBatch.ParamsDefinition;
    rid: 'ri.action.log-husbandry-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-husbandry-batch';

    signatures: logHusbandryBatch.Signatures;
  };
  apiName: 'logHusbandryBatch';
  type: 'action';
  unsanitizedApiName: 'log-husbandry-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHusbandryBatch: logHusbandryBatch = {
  apiName: 'logHusbandryBatch',
  type: 'action',
  unsanitizedApiName: 'log-husbandry-batch',
  osdkMetadata: $osdkMetadata,
};

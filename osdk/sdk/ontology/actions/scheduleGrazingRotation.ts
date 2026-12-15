import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleGrazingRotation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carryingCapacity: {
      displayName: 'CarryingCapacity';
      multiplicity: false;
      nullable: true;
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
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    pastureId: {
      displayName: 'PastureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rotationStatus: {
      displayName: 'RotationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startDate: {
      displayName: 'StartDate';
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
   * Create or update a grazing-rotation plan assigning a flock to a pasture for a defined period.
   */
  export interface Params {
    readonly carryingCapacity?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pastureId: ActionParam.PrimitiveType<'string'>;

    readonly rotationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a grazing-rotation plan assigning a flock to a pasture for a defined period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleGrazingRotation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleGrazingRotation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a grazing-rotation plan assigning a flock to a pasture for a defined period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [carryingCapacity]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} pastureId
 * @param {ActionParam.PrimitiveType<"string">} [rotationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleGrazingRotation extends ActionDefinition<scheduleGrazingRotation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleGrazingRotation';
    description: 'Create or update a grazing-rotation plan assigning a flock to a pasture for a defined period.';
    displayName: 'Schedule Grazing Rotation';
    modifiedEntities: {
      GrazingRotation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleGrazingRotation.ParamsDefinition;
    rid: 'ri.action.schedule-grazing-rotation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-grazing-rotation';

    signatures: scheduleGrazingRotation.Signatures;
  };
  apiName: 'scheduleGrazingRotation';
  type: 'action';
  unsanitizedApiName: 'schedule-grazing-rotation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleGrazingRotation: scheduleGrazingRotation = {
  apiName: 'scheduleGrazingRotation',
  type: 'action',
  unsanitizedApiName: 'schedule-grazing-rotation',
  osdkMetadata: $osdkMetadata,
};

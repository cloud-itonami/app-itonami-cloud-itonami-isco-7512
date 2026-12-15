import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSupplyDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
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
    foodSafetyCompliant: {
      displayName: 'FoodSafetyCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderedAt: {
      displayName: 'OrderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplyOrderId: {
      displayName: 'SupplyOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCostYen: {
      displayName: 'UnitCostYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records the delivery timestamp and food-safety compliance status for a supply order.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foodSafetyCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly orderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityKg: ActionParam.PrimitiveType<'double'>;

    readonly shiftId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplyOrderId: ActionParam.PrimitiveType<'string'>;

    readonly unitCostYen: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the delivery timestamp and food-safety compliance status for a supply order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSupplyDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSupplyDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the delivery timestamp and food-safety compliance status for a supply order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [foodSafetyCompliant]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderedAt]
 * @param {ActionParam.PrimitiveType<"double">} quantityKg
 * @param {ActionParam.PrimitiveType<"string">} [shiftId]
 * @param {ActionParam.PrimitiveType<"string">} supplyOrderId
 * @param {ActionParam.PrimitiveType<"double">} unitCostYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSupplyDelivery extends ActionDefinition<recordSupplyDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSupplyDelivery';
    description: 'Records the delivery timestamp and food-safety compliance status for a supply order.';
    displayName: 'Record Supply Delivery';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSupplyDelivery.ParamsDefinition;
    rid: 'ri.action.record-supply-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-supply-delivery';

    signatures: recordSupplyDelivery.Signatures;
  };
  apiName: 'recordSupplyDelivery';
  type: 'action';
  unsanitizedApiName: 'record-supply-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSupplyDelivery: recordSupplyDelivery = {
  apiName: 'recordSupplyDelivery',
  type: 'action',
  unsanitizedApiName: 'record-supply-delivery',
  osdkMetadata: $osdkMetadata,
};

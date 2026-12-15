import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveShiftGovernance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualOutputUnits: {
      displayName: 'ActualOutputUnits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewMemberId: {
      displayName: 'CrewMemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endTimestamp: {
      displayName: 'EndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    plannedOutputUnits: {
      displayName: 'PlannedOutputUnits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftLabel: {
      displayName: 'ShiftLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startTimestamp: {
      displayName: 'StartTimestamp';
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
   * Submits a production shift for governor approval, transitioning the shift from draft to governor-approved state.
   */
  export interface Params {
    readonly actualOutputUnits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewMemberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plannedOutputUnits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly shiftId: ActionParam.PrimitiveType<'string'>;

    readonly shiftLabel: ActionParam.PrimitiveType<'string'>;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a production shift for governor approval, transitioning the shift from draft to governor-approved state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveShiftGovernance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveShiftGovernance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a production shift for governor approval, transitioning the shift from draft to governor-approved state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actualOutputUnits]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crewMemberId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"integer">} [plannedOutputUnits]
 * @param {ActionParam.PrimitiveType<"string">} shiftId
 * @param {ActionParam.PrimitiveType<"string">} shiftLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveShiftGovernance extends ActionDefinition<approveShiftGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveShiftGovernance';
    description: 'Submits a production shift for governor approval, transitioning the shift from draft to governor-approved state.';
    displayName: 'Approve Shift Governance';
    modifiedEntities: {
      ProductionShift: {
        created: true;
        modified: false;
      };
    };
    parameters: approveShiftGovernance.ParamsDefinition;
    rid: 'ri.action.approve-shift-governance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-shift-governance';

    signatures: approveShiftGovernance.Signatures;
  };
  apiName: 'approveShiftGovernance';
  type: 'action';
  unsanitizedApiName: 'approve-shift-governance';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveShiftGovernance: approveShiftGovernance = {
  apiName: 'approveShiftGovernance',
  type: 'action',
  unsanitizedApiName: 'approve-shift-governance',
  osdkMetadata: $osdkMetadata,
};

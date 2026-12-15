import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateToGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerVersion: {
      displayName: 'AuditLedgerVersion';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorState: {
      displayName: 'GovernorState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hardConstraintCount: {
      displayName: 'HardConstraintCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastDecisionAt: {
      displayName: 'LastDecisionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    softConstraintCount: {
      displayName: 'SoftConstraintCount';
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
   * Triggers a governor escalation when the advisor recommendation score exceeds the escalation threshold or a hard constraint is violated.
   */
  export interface Params {
    readonly auditLedgerVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorState: ActionParam.PrimitiveType<'string'>;

    readonly hardConstraintCount: ActionParam.PrimitiveType<'integer'>;

    readonly lastDecisionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shiftId?: ActionParam.PrimitiveType<'string'> | null;

    readonly softConstraintCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a governor escalation when the advisor recommendation score exceeds the escalation threshold or a hard constraint is violated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateToGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateToGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a governor escalation when the advisor recommendation score exceeds the escalation threshold or a hard constraint is violated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [auditLedgerVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorState
 * @param {ActionParam.PrimitiveType<"integer">} hardConstraintCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDecisionAt]
 * @param {ActionParam.PrimitiveType<"string">} [shiftId]
 * @param {ActionParam.PrimitiveType<"integer">} softConstraintCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateToGovernor extends ActionDefinition<escalateToGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateToGovernor';
    description: 'Triggers a governor escalation when the advisor recommendation score exceeds the escalation threshold or a hard constraint is violated.';
    displayName: 'Escalate to Governor';
    modifiedEntities: {
      BakeryCoordGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateToGovernor.ParamsDefinition;
    rid: 'ri.action.escalate-to-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-to-governor';

    signatures: escalateToGovernor.Signatures;
  };
  apiName: 'escalateToGovernor';
  type: 'action';
  unsanitizedApiName: 'escalate-to-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateToGovernor: escalateToGovernor = {
  apiName: 'escalateToGovernor',
  type: 'action',
  unsanitizedApiName: 'escalate-to-governor',
  osdkMetadata: $osdkMetadata,
};

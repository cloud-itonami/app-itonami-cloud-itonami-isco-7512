import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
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
      nullable: false;
      type: 'string';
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
    familyName: {
      displayName: 'FamilyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    givenName: {
      displayName: 'GivenName';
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
    hiredAt: {
      displayName: 'HiredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    iscoRoleCode: {
      displayName: 'IscoRoleCode';
      multiplicity: false;
      nullable: false;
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
   * Assigns a bakery crew member to a production shift, validating certification level and active status before linking.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certificationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewMemberId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly familyName: ActionParam.PrimitiveType<'string'>;

    readonly givenName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hiredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly iscoRoleCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a bakery crew member to a production shift, validating certification level and active status before linking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a bakery crew member to a production shift, validating certification level and active status before linking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"integer">} [certificationLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewMemberId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} familyName
 * @param {ActionParam.PrimitiveType<"string">} givenName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [hiredAt]
 * @param {ActionParam.PrimitiveType<"string">} iscoRoleCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToShift extends ActionDefinition<assignCrewToShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToShift';
    description: 'Assigns a bakery crew member to a production shift, validating certification level and active status before linking.';
    displayName: 'Assign Crew to Shift';
    modifiedEntities: {
      BakeryCrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToShift.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-shift';

    signatures: assignCrewToShift.Signatures;
  };
  apiName: 'assignCrewToShift';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToShift: assignCrewToShift = {
  apiName: 'assignCrewToShift',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-shift',
  osdkMetadata: $osdkMetadata,
};

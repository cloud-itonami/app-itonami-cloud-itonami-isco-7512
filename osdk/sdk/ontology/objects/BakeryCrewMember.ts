import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionShift } from './ProductionShift.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BakeryCrewMember {
  export type PropertyKeys =
    | 'activeStatus'
    | 'certificationLevel'
    | 'createdAt'
    | 'crewMemberId'
    | 'egressPermitted'
    | 'executionMode'
    | 'familyName'
    | 'givenName'
    | 'governanceStatus'
    | 'hiredAt'
    | 'iscoRoleCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shifts: ProductionShift.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertificationLevel'
     */
    readonly certificationLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrewMemberId'
     */
    readonly crewMemberId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FamilyName'
     */
    readonly familyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GivenName'
     */
    readonly givenName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HiredAt'
     */
    readonly hiredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoRoleCode'
     */
    readonly iscoRoleCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BakeryCrewMember, BakeryCrewMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BakeryCrewMember.Props = keyof BakeryCrewMember.Props,
  > = $Osdk.Instance<BakeryCrewMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BakeryCrewMember.Props = keyof BakeryCrewMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BakeryCrewMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BakeryCrewMember';
  primaryKeyApiName: 'crewMemberId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BakeryCrewMember.ObjectSet;
    props: BakeryCrewMember.Props;
    linksType: BakeryCrewMember.Links;
    strictProps: BakeryCrewMember.StrictProps;
    requiredProps: 'crewMemberId';
    apiName: 'BakeryCrewMember';
    description: 'An individual worker record for a baker, pastry-cook, or confectionery maker assigned to the coordination practice.';
    displayName: 'Bakery Crew Member';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      shifts: $ObjectMetadata.Link<ProductionShift, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'crewMemberId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertificationLevel'
       */
      certificationLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewMemberId'
       */
      crewMemberId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FamilyName'
       */
      familyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GivenName'
       */
      givenName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HiredAt'
       */
      hiredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoRoleCode'
       */
      iscoRoleCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BakeryCrewMember';
    status: 'ACTIVE';
    titleProperty: 'crewMemberId';
    type: 'object';
    visibility: undefined;
  };
}

export const BakeryCrewMember = {
  type: 'object',
  apiName: 'BakeryCrewMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'crewMemberId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BakeryCrewMember',
  },
} satisfies BakeryCrewMember & { internalDoNotUseMetadata: { rid: string } } as BakeryCrewMember;

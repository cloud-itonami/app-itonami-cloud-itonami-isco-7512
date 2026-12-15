import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BakeryCrewMember } from './BakeryCrewMember.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type { BakeryCoordGovernor } from './BakeryCoordGovernor.js';
import type { CoordinationAdvisor } from './CoordinationAdvisor.js';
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

export namespace ProductionShift {
  export type PropertyKeys =
    | 'actualOutputUnits'
    | 'createdAt'
    | 'crewMemberId'
    | 'egressPermitted'
    | 'endTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'plannedOutputUnits'
    | 'shiftId'
    | 'shiftLabel'
    | 'startTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advisedShifts: CoordinationAdvisor.ObjectSet;
    readonly crewMembers: $SingleLinkAccessor<BakeryCrewMember>;
    readonly governedShifts: BakeryCoordGovernor.ObjectSet;
    readonly supplyOrders: SupplyOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualOutputUnits'
     */
    readonly actualOutputUnits: $PropType['integer'] | undefined;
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
    readonly crewMemberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndTimestamp'
     */
    readonly endTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedOutputUnits'
     */
    readonly plannedOutputUnits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftId'
     */
    readonly shiftId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShiftLabel'
     */
    readonly shiftLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartTimestamp'
     */
    readonly startTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProductionShift, ProductionShift.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionShift.Props = keyof ProductionShift.Props,
  > = $Osdk.Instance<ProductionShift, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionShift.Props = keyof ProductionShift.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionShift extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionShift';
  primaryKeyApiName: 'shiftId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionShift.ObjectSet;
    props: ProductionShift.Props;
    linksType: ProductionShift.Links;
    strictProps: ProductionShift.StrictProps;
    requiredProps: 'shiftId';
    apiName: 'ProductionShift';
    description: 'A scheduled bakery production shift linking crew assignments to time windows and output targets.';
    displayName: 'Production Shift';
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
      advisedShifts: $ObjectMetadata.Link<CoordinationAdvisor, true>;
      crewMembers: $ObjectMetadata.Link<BakeryCrewMember, false>;
      governedShifts: $ObjectMetadata.Link<BakeryCoordGovernor, true>;
      supplyOrders: $ObjectMetadata.Link<SupplyOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shiftId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualOutputUnits'
       */
      actualOutputUnits: $PropertyDef<'integer', 'nullable', 'single'>;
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
      crewMemberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndTimestamp'
       */
      endTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedOutputUnits'
       */
      plannedOutputUnits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftId'
       */
      shiftId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftLabel'
       */
      shiftLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartTimestamp'
       */
      startTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProductionShift';
    status: 'ACTIVE';
    titleProperty: 'shiftId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionShift = {
  type: 'object',
  apiName: 'ProductionShift',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shiftId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionShift',
  },
} satisfies ProductionShift & { internalDoNotUseMetadata: { rid: string } } as ProductionShift;

import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7512 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBakeryCrewMember = defineObject({
  apiName: "BakeryCrewMember",
  displayName: "Bakery Crew Member",
  pluralDisplayName: "Bakery Crew Members",
  description: "An individual worker record for a baker, pastry-cook, or confectionery maker assigned to the coordination practice.",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    givenName: str(),
    familyName: str(),
    iscoRoleCode: str(),
    certificationLevel: int(),
    activeStatus: bool(),
    hiredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionShift = defineObject({
  apiName: "ProductionShift",
  displayName: "Production Shift",
  pluralDisplayName: "Production Shifts",
  description: "A scheduled bakery production shift linking crew assignments to time windows and output targets.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    shiftLabel: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    plannedOutputUnits: int(),
    governorApproved: bool(),
    actualOutputUnits: int(),
    crewMemberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or logistics order for raw materials (flour, sugar, dairy, etc.) tracked through the coordination pipeline.",
  primaryKeyPropertyApiName: "supplyOrderId",
  titlePropertyApiName: "supplyOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyOrderId: str(),
    materialName: str(),
    quantityKg: dbl(),
    unitCostYen: dbl(),
    orderedAt: ts(),
    deliveredAt: ts(),
    foodSafetyCompliant: bool(),
    shiftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBakeryCoordGovernor = defineObject({
  apiName: "BakeryCoordGovernor",
  displayName: "Bakery Coordination Governor",
  pluralDisplayName: "Bakery Coordination Governors",
  description: "The governor entity that gates actor decisions, enforces hard/soft constraints, and maintains the audit ledger for the coordination practice.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorState: str(),
    hardConstraintCount: int(),
    softConstraintCount: int(),
    lastDecisionAt: ts(),
    auditLedgerVersion: int(),
    shiftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationAdvisor = defineObject({
  apiName: "CoordinationAdvisor",
  displayName: "Coordination Advisor",
  pluralDisplayName: "Coordination Advisors",
  description: "The advisory entity that evaluates crew-task fit, supply-demand balance, and suggests scheduling adjustments before governor review.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    advisorMode: str(),
    recommendationScore: dbl(),
    lastAdviceAt: ts(),
    escalationThreshold: dbl(),
    shiftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing a governor decision, actor action, or human-in-the-loop approval event.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorNodeId: str(),
    recordedAt: ts(),
    humanApproverId: str(),
    immutable: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToShift = defineLink({
  apiName: "assignedToShift",
  one: {
    object: objBakeryCrewMember,
    metadata: {
      apiName: "shifts",
      displayName: "shifts",
      pluralDisplayName: "shifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionShift,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewMemberId",
});

export const linkFulfillsSupplyOrder = defineLink({
  apiName: "fulfillsSupplyOrder",
  one: {
    object: objProductionShift,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "productionShifts",
      displayName: "productionShifts",
      pluralDisplayName: "productionShifts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const linkGovernedBy = defineLink({
  apiName: "governedBy",
  one: {
    object: objProductionShift,
    metadata: {
      apiName: "governedShifts",
      displayName: "governedShifts",
      pluralDisplayName: "governedShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBakeryCoordGovernor,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const linkAdvisedBy = defineLink({
  apiName: "advisedBy",
  one: {
    object: objProductionShift,
    metadata: {
      apiName: "advisedShifts",
      displayName: "advisedShifts",
      pluralDisplayName: "advisedShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationAdvisor,
    metadata: {
      apiName: "advisor",
      displayName: "advisor",
      pluralDisplayName: "advisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const linkLoggedInLedger = defineLink({
  apiName: "loggedInLedger",
  one: {
    object: objBakeryCoordGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionAssignCrewToShift = defineCreateObjectAction({
  objectType: objBakeryCrewMember,
  apiName: "assign-crew-to-shift",
  displayName: "Assign Crew to Shift",
  description: "Assigns a bakery crew member to a production shift, validating certification level and active status before linking.",
  status: "active",
  parameterConfiguration: {
    crewMemberId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    iscoRoleCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveShiftGovernance = defineCreateObjectAction({
  objectType: objProductionShift,
  apiName: "approve-shift-governance",
  displayName: "Approve Shift Governance",
  description: "Submits a production shift for governor approval, transitioning the shift from draft to governor-approved state.",
  status: "active",
  parameterConfiguration: {
    shiftId: reqStr(),
    shiftLabel: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateToGovernor = defineCreateObjectAction({
  objectType: objBakeryCoordGovernor,
  apiName: "escalate-to-governor",
  displayName: "Escalate to Governor",
  description: "Triggers a governor escalation when the advisor recommendation score exceeds the escalation threshold or a hard constraint is violated.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorState: reqStr(),
    hardConstraintCount: reqInt(),
    softConstraintCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSupplyDelivery = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "record-supply-delivery",
  displayName: "Record Supply Delivery",
  description: "Records the delivery timestamp and food-safety compliance status for a supply order.",
  status: "active",
  parameterConfiguration: {
    supplyOrderId: reqStr(),
    materialName: reqStr(),
    quantityKg: reqDbl(),
    unitCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable entry to the audit ledger, capturing the event type, actor node, and optional human approver.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorNodeId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

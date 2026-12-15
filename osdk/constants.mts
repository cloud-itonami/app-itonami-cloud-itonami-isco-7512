export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7512" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-751-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bakerycoordinationpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7512" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bakery Scheduling & Logistics Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 7512 (Bakers, Pastry-cooks and Confectionery Makers) covering crew scheduling, supply coordination, and audit-ledger governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bakery-coordination-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BakeryCrewMember": "crewMemberId",
  "ProductionShift": "shiftId",
  "SupplyOrder": "supplyOrderId",
  "BakeryCoordGovernor": "governorId",
  "CoordinationAdvisor": "advisorId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-shift": {
    "objectType": "BakeryCrewMember",
    "primaryKey": "crewMemberId"
  },
  "approve-shift-governance": {
    "objectType": "ProductionShift",
    "primaryKey": "shiftId"
  },
  "escalate-to-governor": {
    "objectType": "BakeryCoordGovernor",
    "primaryKey": "governorId"
  },
  "record-supply-delivery": {
    "objectType": "SupplyOrder",
    "primaryKey": "supplyOrderId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

export const REPO_FULL_NAME = "cloud-itonami/app-itonami-screener" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-screener-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sanctionsamlscreening" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiScreener" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sanctions & AML Screening Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for screening customer names and transactions against international sanctions designation lists, managing cases, rules, and audit trails within the cloud-itonami compliance fleet." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sanctions-aml-screening-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CustomerProfile": "entityId",
  "ScreeningCase": "caseId",
  "SanctionsList": "listId",
  "ScreeningRule": "ruleId",
  "TransactionRecord": "transactionId",
  "AuditTrailEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-screening": {
    "objectType": "CustomerProfile",
    "primaryKey": "entityId"
  },
  "open-case": {
    "objectType": "ScreeningCase",
    "primaryKey": "caseId"
  },
  "update-rule": {
    "objectType": "ScreeningRule",
    "primaryKey": "ruleId"
  },
  "sync-sanctions-list": {
    "objectType": "SanctionsList",
    "primaryKey": "listId"
  },
  "close-case": {
    "objectType": "ScreeningCase",
    "primaryKey": "caseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

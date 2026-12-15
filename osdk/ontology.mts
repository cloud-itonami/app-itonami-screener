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
  description: "Common governed interface for cloud-itonami/app-itonami-screener under ADR-2608130100 and ADR-0093.",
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

export const objCustomerProfile = defineObject({
  apiName: "CustomerProfile",
  displayName: "Customer Profile",
  pluralDisplayName: "Customer Profiles",
  description: "A screened entity (natural person or legal entity) subject to sanctions and AML screening across the cloud-itonami fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    jurisdictionCode: str(),
    riskTier: str(),
    lastScreenedAt: ts(),
    isPep: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScreeningCase = defineObject({
  apiName: "ScreeningCase",
  displayName: "Screening Case",
  pluralDisplayName: "Screening Cases",
  description: "An investigation case opened when a screening match or alert is triggered against a customer profile.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    status: str(),
    severity: str(),
    openedAt: ts(),
    closedAt: ts(),
    assignedOfficer: str(),
    entityId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanctionsList = defineObject({
  apiName: "SanctionsList",
  displayName: "Sanctions Designation List",
  pluralDisplayName: "Sanctions Designation Lists",
  description: "A regulatory designation list (e.g., OFAC SDN, UN Security Council, EU FSF, UK OFSI, Japan MOF) against which entities are screened.",
  primaryKeyPropertyApiName: "listId",
  titlePropertyApiName: "listId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listId: str(),
    listName: str(),
    issuingAuthority: str(),
    jurisdictionCode: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
    ruleId: str(),
    transactionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScreeningRule = defineObject({
  apiName: "ScreeningRule",
  displayName: "Screening Rule",
  pluralDisplayName: "Screening Rules",
  description: "A configurable rule within the rules engine that evaluates customer names or transactions against sanctions lists and risk thresholds.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleType: str(),
    thresholdUsd: dbl(),
    isActive: bool(),
    version: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransactionRecord = defineObject({
  apiName: "TransactionRecord",
  displayName: "Transaction Record",
  pluralDisplayName: "Transaction Records",
  description: "A financial transaction ingested via ksqlDB and evaluated against screening rules and sanctions lists.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(),
    amountUsd: dbl(),
    counterpartyName: str(),
    counterpartyJurisdiction: str(),
    executedAt: ts(),
    screeningResult: str(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable log entry recording a screening decision, rule change, or case action for regulatory compliance.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    detailPayload: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCustomerHasCases = defineLink({
  apiName: "customerHasCases",
  one: {
    object: objCustomerProfile,
    metadata: {
      apiName: "cases",
      displayName: "cases",
      pluralDisplayName: "cases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScreeningCase,
    metadata: {
      apiName: "customer",
      displayName: "customer",
      pluralDisplayName: "customer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseReferencesTransaction = defineLink({
  apiName: "caseReferencesTransaction",
  one: {
    object: objScreeningCase,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransactionRecord,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkRuleEvaluatesAgainstList = defineLink({
  apiName: "ruleEvaluatesAgainstList",
  one: {
    object: objScreeningRule,
    metadata: {
      apiName: "targetLists",
      displayName: "targetLists",
      pluralDisplayName: "targetLists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsList,
    metadata: {
      apiName: "rule",
      displayName: "rule",
      pluralDisplayName: "rule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkTransactionScreenedAgainstList = defineLink({
  apiName: "transactionScreenedAgainstList",
  one: {
    object: objTransactionRecord,
    metadata: {
      apiName: "matchedLists",
      displayName: "matchedLists",
      pluralDisplayName: "matchedLists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsList,
    metadata: {
      apiName: "transaction",
      displayName: "transaction",
      pluralDisplayName: "transaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const linkAuditEntryForCase = defineLink({
  apiName: "auditEntryForCase",
  one: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "relatedCases",
      displayName: "relatedCases",
      pluralDisplayName: "relatedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScreeningCase,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionInitiateScreening = defineCreateObjectAction({
  objectType: objCustomerProfile,
  apiName: "initiate-screening",
  displayName: "Initiate Screening",
  description: "Trigger a full screening evaluation of a customer profile against all active sanctions lists and rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    jurisdictionCode: reqStr(),
    riskTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenCase = defineCreateObjectAction({
  objectType: objScreeningCase,
  apiName: "open-case",
  displayName: "Open Case",
  description: "Create a new investigation case from a screening alert or manual referral.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    status: reqStr(),
    severity: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRule = defineCreateObjectAction({
  objectType: objScreeningRule,
  apiName: "update-rule",
  displayName: "Update Screening Rule",
  description: "Modify a screening rule's parameters, threshold, or active status and publish the change event.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleType: reqStr(),
    thresholdUsd: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncSanctionsList = defineCreateObjectAction({
  objectType: objSanctionsList,
  apiName: "sync-sanctions-list",
  displayName: "Sync Sanctions List",
  description: "Re-fetch the latest entries from the designation list publisher and update the local catalog.",
  status: "active",
  parameterConfiguration: {
    listId: reqStr(),
    listName: reqStr(),
    issuingAuthority: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseCase = defineCreateObjectAction({
  objectType: objScreeningCase,
  apiName: "close-case",
  displayName: "Close Case",
  description: "Resolve and close an investigation case with a final disposition.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    status: reqStr(),
    severity: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

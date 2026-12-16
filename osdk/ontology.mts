import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCustomerProfile = defineObject({
  apiName: "CustomerProfile",
  displayName: "Customer Profile",
  pluralDisplayName: "Customer Profiles",
  description: "Entity record representing a screened party subject to sanctions and AML review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fullName: str(),
    countryCode: str(),
    riskTier: str(),
    lastScreenedAt: ts(),
    isPep: bool(),
    ruleId: str(),
    transactionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScreeningCase = defineObject({
  apiName: "ScreeningCase",
  displayName: "Screening Case",
  pluralDisplayName: "Screening Cases",
  description: "Investigation case opened when a screening match or alert is triggered.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    status: str(),
    openedAt: ts(),
    closedAt: ts(),
    severity: str(),
    isEscalated: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanctionsList = defineObject({
  apiName: "SanctionsList",
  displayName: "Sanctions Designation List",
  pluralDisplayName: "Sanctions Designation Lists",
  description: "Reference record for a sanctions designation list sourced from a regulatory authority.",
  primaryKeyPropertyApiName: "listId",
  titlePropertyApiName: "listId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listId: str(),
    sourceAuthority: str(),
    lastSyncedAt: ts(),
    entryCount: int(),
    isActive: bool(),
    caseId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScreeningRule = defineObject({
  apiName: "ScreeningRule",
  displayName: "Screening Rule",
  pluralDisplayName: "Screening Rules",
  description: "Configurable rule governing how screening logic evaluates customer and transaction data.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleType: str(),
    thresholdValue: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransactionRecord = defineObject({
  apiName: "TransactionRecord",
  displayName: "Transaction Record",
  pluralDisplayName: "Transaction Records",
  description: "Financial transaction subject to AML screening and threshold evaluation.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(),
    amountUsd: dbl(),
    counterpartyId: str(),
    executedAt: ts(),
    isFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "Immutable log entry recording state changes and actions within the screening domain.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    details: str(),
    caseId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkCaseReferencesList = defineLink({
  apiName: "caseReferencesList",
  one: {
    object: objScreeningCase,
    metadata: {
      apiName: "referencedLists",
      displayName: "referencedLists",
      pluralDisplayName: "referencedLists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsList,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkRuleAppliesToCustomer = defineLink({
  apiName: "ruleAppliesToCustomer",
  one: {
    object: objScreeningRule,
    metadata: {
      apiName: "applicableCustomers",
      displayName: "applicableCustomers",
      pluralDisplayName: "applicableCustomers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomerProfile,
    metadata: {
      apiName: "rule",
      displayName: "rule",
      pluralDisplayName: "rule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkTransactionBelongsToCustomer = defineLink({
  apiName: "transactionBelongsToCustomer",
  one: {
    object: objTransactionRecord,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomerProfile,
    metadata: {
      apiName: "customer",
      displayName: "customer",
      pluralDisplayName: "customer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const linkCaseGeneratedAuditEntry = defineLink({
  apiName: "caseGeneratedAuditEntry",
  one: {
    object: objScreeningCase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sanctionsAmlScreeningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sanctionsAmlScreeningGovernedRecords",
      displayName: "sanctionsAmlScreeningGovernedRecords",
      pluralDisplayName: "sanctionsAmlScreeningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomerProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sanctionsAmlScreeningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sanctionsAmlScreeningDomainItems",
      displayName: "sanctionsAmlScreeningDomainItems",
      pluralDisplayName: "sanctionsAmlScreeningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomerProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateScreening = defineCreateObjectAction({
  objectType: objCustomerProfile,
  apiName: "initiate-screening",
  displayName: "Initiate Screening",
  description: "Trigger a sanctions screening run against the specified customer profile using active rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fullName: reqStr(),
    countryCode: reqStr(),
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
  description: "Create a new investigation case linked to a customer when a screening match is detected.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    status: reqStr(),
    openedAt: reqTs(),
    closedAt: reqTs(),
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
  description: "Mark a screening case as resolved and record the closure timestamp.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    status: reqStr(),
    openedAt: reqTs(),
    closedAt: reqTs(),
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
  description: "Re-fetch the latest entries from the designation list source and update the entry count.",
  status: "active",
  parameterConfiguration: {
    listId: reqStr(),
    sourceAuthority: reqStr(),
    lastSyncedAt: reqTs(),
    entryCount: reqInt(),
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
  displayName: "Update Rule",
  description: "Modify the threshold value or activation status of a screening rule.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleType: reqStr(),
    thresholdValue: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

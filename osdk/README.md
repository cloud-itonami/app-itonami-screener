<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-screener — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-screener-v1`
- **Display Name**: Sanctions & AML Screening Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sanctionsAmlScreeningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sanctionsAmlScreeningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CustomerProfile` (PK: `entityId`) — Entity record representing a screened party subject to sanctions and AML review.
- `ScreeningCase` (PK: `caseId`) — Investigation case opened when a screening match or alert is triggered.
- `SanctionsList` (PK: `listId`) — Reference record for a sanctions designation list sourced from a regulatory authority.
- `ScreeningRule` (PK: `ruleId`) — Configurable rule governing how screening logic evaluates customer and transaction data.
- `TransactionRecord` (PK: `transactionId`) — Financial transaction subject to AML screening and threshold evaluation.
- `AuditTrailEntry` (PK: `entryId`) — Immutable log entry recording state changes and actions within the screening domain.

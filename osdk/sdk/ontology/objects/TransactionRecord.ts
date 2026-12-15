import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ScreeningCase } from './ScreeningCase.js';
import type { SanctionsList } from './SanctionsList.js';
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

export namespace TransactionRecord {
  export type PropertyKeys =
    | 'amountUsd'
    | 'caseId'
    | 'counterpartyJurisdiction'
    | 'counterpartyName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'screeningResult'
    | 'transactionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly case: $SingleLinkAccessor<ScreeningCase>;
    readonly matchedLists: SanctionsList.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AmountUsd'
     */
    readonly amountUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CounterpartyJurisdiction'
     */
    readonly counterpartyJurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CounterpartyName'
     */
    readonly counterpartyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutedAt'
     */
    readonly executedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ScreeningResult'
     */
    readonly screeningResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionId'
     */
    readonly transactionId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<TransactionRecord, TransactionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransactionRecord.Props = keyof TransactionRecord.Props,
  > = $Osdk.Instance<TransactionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransactionRecord.Props = keyof TransactionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TransactionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TransactionRecord';
  primaryKeyApiName: 'transactionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TransactionRecord.ObjectSet;
    props: TransactionRecord.Props;
    linksType: TransactionRecord.Links;
    strictProps: TransactionRecord.StrictProps;
    requiredProps: 'transactionId';
    apiName: 'TransactionRecord';
    description: 'A financial transaction ingested via ksqlDB and evaluated against screening rules and sanctions lists.';
    displayName: 'Transaction Record';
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
      case: $ObjectMetadata.Link<ScreeningCase, false>;
      matchedLists: $ObjectMetadata.Link<SanctionsList, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transactionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AmountUsd'
       */
      amountUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CounterpartyJurisdiction'
       */
      counterpartyJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CounterpartyName'
       */
      counterpartyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutedAt'
       */
      executedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ScreeningResult'
       */
      screeningResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionId'
       */
      transactionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.TransactionRecord';
    status: 'ACTIVE';
    titleProperty: 'transactionId';
    type: 'object';
    visibility: undefined;
  };
}

export const TransactionRecord = {
  type: 'object',
  apiName: 'TransactionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transactionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TransactionRecord',
  },
} satisfies TransactionRecord & { internalDoNotUseMetadata: { rid: string } } as TransactionRecord;

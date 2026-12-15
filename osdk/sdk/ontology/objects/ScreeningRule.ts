import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace ScreeningRule {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'ruleId'
    | 'ruleType'
    | 'thresholdUsd'
    | 'updatedAt'
    | 'validationDigest'
    | 'version';

  export interface Links {
    readonly targetLists: SanctionsList.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RuleType'
     */
    readonly ruleType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThresholdUsd'
     */
    readonly thresholdUsd: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'Version'
     */
    readonly version: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ScreeningRule, ScreeningRule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScreeningRule.Props = keyof ScreeningRule.Props,
  > = $Osdk.Instance<ScreeningRule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScreeningRule.Props = keyof ScreeningRule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ScreeningRule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ScreeningRule';
  primaryKeyApiName: 'ruleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ScreeningRule.ObjectSet;
    props: ScreeningRule.Props;
    linksType: ScreeningRule.Links;
    strictProps: ScreeningRule.StrictProps;
    requiredProps: 'ruleId';
    apiName: 'ScreeningRule';
    description: 'A configurable rule within the rules engine that evaluates customer names or transactions against sanctions lists and risk thresholds.';
    displayName: 'Screening Rule';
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
      targetLists: $ObjectMetadata.Link<SanctionsList, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ruleId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleType'
       */
      ruleType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdUsd'
       */
      thresholdUsd: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Version'
       */
      version: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ScreeningRule';
    status: 'ACTIVE';
    titleProperty: 'ruleId';
    type: 'object';
    visibility: undefined;
  };
}

export const ScreeningRule = {
  type: 'object',
  apiName: 'ScreeningRule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ruleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ScreeningRule',
  },
} satisfies ScreeningRule & { internalDoNotUseMetadata: { rid: string } } as ScreeningRule;

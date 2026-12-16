import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fullName: {
      displayName: 'FullName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPep: {
      displayName: 'IsPep';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastScreenedAt: {
      displayName: 'LastScreenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskTier: {
      displayName: 'RiskTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transactionId: {
      displayName: 'TransactionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger a sanctions screening run against the specified customer profile using active rules.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPep?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastScreenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskTier: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transactionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a sanctions screening run against the specified customer profile using active rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a sanctions screening run against the specified customer profile using active rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fullName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPep]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScreenedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} riskTier
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"string">} [transactionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateScreening extends ActionDefinition<initiateScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateScreening';
    description: 'Trigger a sanctions screening run against the specified customer profile using active rules.';
    displayName: 'Initiate Screening';
    modifiedEntities: {
      CustomerProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateScreening.ParamsDefinition;
    rid: 'ri.action.initiate-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-screening';

    signatures: initiateScreening.Signatures;
  };
  apiName: 'initiateScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateScreening: initiateScreening = {
  apiName: 'initiateScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-screening',
  osdkMetadata: $osdkMetadata,
};

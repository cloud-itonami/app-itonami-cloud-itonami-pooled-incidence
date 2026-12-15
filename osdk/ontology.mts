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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-pooled-incidence under ADR-2608130100 and ADR-0093.",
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

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "A member entity of the association whose observations are pooled for rare-event analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipStart: ts(),
    membershipEnd: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdverseEventRecord = defineObject({
  apiName: "AdverseEventRecord",
  displayName: "Adverse Event Record",
  pluralDisplayName: "Adverse Event Records",
  description: "A single observed adverse event occurrence attributed to a specific association member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDescription: str(),
    eventTimestamp: ts(),
    severityScore: dbl(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationPool = defineObject({
  apiName: "ObservationPool",
  displayName: "Observation Pool",
  pluralDisplayName: "Observation Pools",
  description: "A time-bounded pool aggregating observations from multiple association members for pooled incidence analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    poolLabel: str(),
    poolStart: ts(),
    poolEnd: ts(),
    memberCount: int(),
    totalObservations: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidenceEstimate = defineObject({
  apiName: "IncidenceEstimate",
  displayName: "Incidence Estimate",
  pluralDisplayName: "Incidence Estimates",
  description: "A statistical estimate of pooled incidence rate derived from observation pool data, with confidence bounds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pointEstimate: dbl(),
    lowerBound: dbl(),
    upperBound: dbl(),
    isRefused: bool(),
    refusalReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdmissionRule = defineObject({
  apiName: "AdmissionRule",
  displayName: "Admission Rule",
  pluralDisplayName: "Admission Rules",
  description: "A rule governing whether an observation or event record is admissible into the pooled analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleDescription: str(),
    isActive: bool(),
    minObservationsRequired: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefusalRecord = defineObject({
  apiName: "RefusalRecord",
  displayName: "Refusal Record",
  pluralDisplayName: "Refusal Records",
  description: "A record documenting a refusal to produce an incidence estimate when the pool cannot honestly support the question.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    refusalTimestamp: ts(),
    refusalCode: str(),
    refusalNarrative: str(),
    poolSizeAtRefusal: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberContribution = defineLink({
  apiName: "memberContribution",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "adverseEventRecords",
      displayName: "adverseEventRecords",
      pluralDisplayName: "adverseEventRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdverseEventRecord,
    metadata: {
      apiName: "contributingMember",
      displayName: "contributingMember",
      pluralDisplayName: "contributingMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPoolMembership = defineLink({
  apiName: "poolMembership",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "observationPools",
      displayName: "observationPools",
      pluralDisplayName: "observationPools",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationPool,
    metadata: {
      apiName: "poolMember",
      displayName: "poolMember",
      pluralDisplayName: "poolMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPoolYieldsEstimate = defineLink({
  apiName: "poolYieldsEstimate",
  one: {
    object: objObservationPool,
    metadata: {
      apiName: "incidenceEstimates",
      displayName: "incidenceEstimates",
      pluralDisplayName: "incidenceEstimates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidenceEstimate,
    metadata: {
      apiName: "sourcePool",
      displayName: "sourcePool",
      pluralDisplayName: "sourcePool",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleGovernsPool = defineLink({
  apiName: "ruleGovernsPool",
  one: {
    object: objAdmissionRule,
    metadata: {
      apiName: "governedPools",
      displayName: "governedPools",
      pluralDisplayName: "governedPools",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationPool,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPoolTriggeredRefusal = defineLink({
  apiName: "poolTriggeredRefusal",
  one: {
    object: objObservationPool,
    metadata: {
      apiName: "refusalRecords",
      displayName: "refusalRecords",
      pluralDisplayName: "refusalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefusalRecord,
    metadata: {
      apiName: "triggeringPool",
      displayName: "triggeringPool",
      pluralDisplayName: "triggeringPool",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdmitEventToPool = defineCreateObjectAction({
  objectType: objAdverseEventRecord,
  apiName: "admit-event-to-pool",
  displayName: "Admit Event to Pool",
  description: "Evaluate an adverse event record against active admission rules and admit it into the observation pool if it passes all checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDescription: reqStr(),
    eventTimestamp: reqTs(),
    severityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputePooledIncidence = defineCreateObjectAction({
  objectType: objIncidenceEstimate,
  apiName: "compute-pooled-incidence",
  displayName: "Compute Pooled Incidence",
  description: "Calculate a pooled incidence estimate from the observation pool data, delegating statistical truth to kotoba-lang/dynamics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pointEstimate: reqDbl(),
    lowerBound: reqDbl(),
    upperBound: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefuseEstimate = defineCreateObjectAction({
  objectType: objRefusalRecord,
  apiName: "refuse-estimate",
  displayName: "Refuse Incidence Estimate",
  description: "Issue a formal refusal to produce an incidence estimate when the pool cannot honestly support the question.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    refusalTimestamp: reqTs(),
    refusalCode: reqStr(),
    refusalNarrative: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateAdmissionRule = defineCreateObjectAction({
  objectType: objAdmissionRule,
  apiName: "activate-admission-rule",
  displayName: "Activate Admission Rule",
  description: "Enable an admission rule so that it is enforced when evaluating event records for pool inclusion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleDescription: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseObservationPool = defineCreateObjectAction({
  objectType: objObservationPool,
  apiName: "close-observation-pool",
  displayName: "Close Observation Pool",
  description: "Finalize the observation window for a pool, preventing further event admissions and triggering estimate computation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    poolLabel: reqStr(),
    poolStart: reqTs(),
    poolEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

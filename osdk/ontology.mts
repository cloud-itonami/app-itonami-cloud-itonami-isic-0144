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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0144 under ADR-2608130100 and ADR-0093.",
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

export const objFlockRecord = defineObject({
  apiName: "FlockRecord",
  displayName: "Flock Record",
  pluralDisplayName: "Flock Records",
  description: "A managed flock of sheep or goats with head count, breed, and current pen assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    species: str(),
    breed: str(),
    headCount: int(),
    penAssignment: str(),
    lastHealthCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHusbandryBatch = defineObject({
  apiName: "HusbandryBatch",
  displayName: "Husbandry Batch",
  pluralDisplayName: "Husbandry Batchs",
  description: "A logged batch of husbandry activity (feeding, shearing, breeding, or health-check) tied to a specific flock.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activityType: str(),
    batchDate: ts(),
    quantityProcessed: int(),
    notes: str(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrazingRotation = defineObject({
  apiName: "GrazingRotation",
  displayName: "Grazing Rotation",
  pluralDisplayName: "Grazing Rotations",
  description: "A scheduled grazing-rotation plan that assigns a flock to a pasture for a defined period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pastureId: str(),
    startDate: ts(),
    endDate: ts(),
    carryingCapacity: dbl(),
    rotationStatus: str(),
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
  description: "A procurement order for farm supplies such as feed, bedding, or veterinary materials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    orderDate: ts(),
    totalCost: dbl(),
    deliveryDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-logged decision record produced by the FlockOperationsGovernor for a given operation phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    rationale: str(),
    decisionTimestamp: ts(),
    costThresholdMet: bool(),
    closedOpAllowlisted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPasture = defineObject({
  apiName: "Pasture",
  displayName: "Pasture",
  pluralDisplayName: "Pastures",
  description: "A physical land area designated for grazing, with capacity and condition tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    areaHectares: dbl(),
    vegetationScore: dbl(),
    lastRestPeriod: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFlockHasHusbandryBatch = defineLink({
  apiName: "flockHasHusbandryBatch",
  one: {
    object: objFlockRecord,
    metadata: {
      apiName: "husbandryBatches",
      displayName: "husbandryBatches",
      pluralDisplayName: "husbandryBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHusbandryBatch,
    metadata: {
      apiName: "flockRecord",
      displayName: "flockRecord",
      pluralDisplayName: "flockRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrazingRotationAssignsFlock = defineLink({
  apiName: "grazingRotationAssignsFlock",
  one: {
    object: objGrazingRotation,
    metadata: {
      apiName: "assignedFlocks",
      displayName: "assignedFlocks",
      pluralDisplayName: "assignedFlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlockRecord,
    metadata: {
      apiName: "grazingRotations",
      displayName: "grazingRotations",
      pluralDisplayName: "grazingRotations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrazingRotationUsesPasture = defineLink({
  apiName: "grazingRotationUsesPasture",
  one: {
    object: objGrazingRotation,
    metadata: {
      apiName: "usedPastures",
      displayName: "usedPastures",
      pluralDisplayName: "usedPastures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasture,
    metadata: {
      apiName: "grazingRotations",
      displayName: "grazingRotations",
      pluralDisplayName: "grazingRotations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderForFlock = defineLink({
  apiName: "supplyOrderForFlock",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "relatedFlocks",
      displayName: "relatedFlocks",
      pluralDisplayName: "relatedFlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlockRecord,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGatesBatch = defineLink({
  apiName: "governorDecisionGatesBatch",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "gatedBatches",
      displayName: "gatedBatches",
      pluralDisplayName: "gatedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHusbandryBatch,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogHusbandryBatch = defineCreateObjectAction({
  objectType: objHusbandryBatch,
  apiName: "log-husbandry-batch",
  displayName: "Log Husbandry Batch",
  description: "Record a new husbandry batch (feeding, shearing, breeding, or health-check) against a flock.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    activityType: reqStr(),
    batchDate: reqTs(),
    quantityProcessed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleGrazingRotation = defineCreateObjectAction({
  objectType: objGrazingRotation,
  apiName: "schedule-grazing-rotation",
  displayName: "Schedule Grazing Rotation",
  description: "Create or update a grazing-rotation plan assigning a flock to a pasture for a defined period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pastureId: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Initiate a new procurement order for farm supplies linked to a flock operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    orderDate: reqTs(),
    totalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor decision (commit, escalate, or hold) for an operation phase with audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePastureCondition = defineCreateObjectAction({
  objectType: objPasture,
  apiName: "update-pasture-condition",
  displayName: "Update Pasture Condition",
  description: "Update the vegetation score and rest-period tracking for a pasture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    areaHectares: reqDbl(),
    vegetationScore: reqDbl(),
    lastRestPeriod: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

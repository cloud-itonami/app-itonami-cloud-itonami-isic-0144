export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0144" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-014-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sheepgoatfarmoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0144" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sheep & Goat Farm Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for sheep-and-goat farm husbandry records, grazing-rotation scheduling, shearing/breeding operations, and supply procurement governed by a governor-gated actor pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sheep-goat-farm-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlockRecord": "entityId",
  "HusbandryBatch": "entityId",
  "GrazingRotation": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "Pasture": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-husbandry-batch": {
    "objectType": "HusbandryBatch",
    "primaryKey": "entityId"
  },
  "schedule-grazing-rotation": {
    "objectType": "GrazingRotation",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "update-pasture-condition": {
    "objectType": "Pasture",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-pooled-incidence" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-pooled-i-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pooledincidence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiPooledIncidenc" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pooled Incidence Commons" as const;
export const ONTOLOGY_SUMMARY = "Ontology for pooling rare adverse-event observations across association members and enforcing admission discipline and honest refusal when the pool cannot support a statistical question." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pooled-incidence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationMember": "entityId",
  "AdverseEventRecord": "entityId",
  "ObservationPool": "entityId",
  "IncidenceEstimate": "entityId",
  "AdmissionRule": "entityId",
  "RefusalRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-event-to-pool": {
    "objectType": "AdverseEventRecord",
    "primaryKey": "entityId"
  },
  "compute-pooled-incidence": {
    "objectType": "IncidenceEstimate",
    "primaryKey": "entityId"
  },
  "refuse-estimate": {
    "objectType": "RefusalRecord",
    "primaryKey": "entityId"
  },
  "activate-admission-rule": {
    "objectType": "AdmissionRule",
    "primaryKey": "entityId"
  },
  "close-observation-pool": {
    "objectType": "ObservationPool",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

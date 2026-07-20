export type Pathway = "integrated" | "finance" | "governance" | "restoration" | "case-study";
export type GeographicMode = "international" | "country" | "community";
export type ConflictLevel = "GREEN" | "AMBER" | "RED";
export type OutputStatus = "DRAFT_FOR_HUMAN_REVIEW" | "LIMITED_EVIDENCE" | "BLOCKED";
export type ReadinessStatus = "EARLY_CONCEPT" | "EVIDENCE_GAPS" | "CONDITIONAL_READINESS" | "READY_FOR_HUMAN_REVIEW" | "BLOCKED";
export type ReadinessDimensionId = "evidence" | "rights" | "technical" | "institutions" | "finance" | "monitoring";

export interface Scenario {
  pathway: Pathway;
  geographicMode: GeographicMode;
  countryOrRegion: string;
  locality: string;
  primaryProblem: string;
  userGoal: string;
  tenureStatus: string;
  fundingStage: string;
  restorationObjective: string;
  sensitiveInformationConfirmedAbsent: boolean;
  humanReviewAcknowledged: boolean;
}

export interface EvidenceRecord {
  id: string;
  layer: "international" | "country" | "community";
  jurisdiction: string;
  topics: Pathway[];
  title: string;
  issuer: string;
  url: string;
  reliability: "high" | "medium";
  summary: string;
  useLimit: string;
}

export interface Intervention {
  sequence: number;
  title: string;
  purpose: string;
  timeframe: string;
  responsibleActor: string;
  resourceIntensity: "Low" | "Medium" | "High";
  evidenceIds: string[];
  safeguards: string[];
}

export interface ReadinessDimension {
  id: ReadinessDimensionId;
  label: string;
  score: number;
  assessment: string;
  nextAction: string;
}

export interface ReadinessPassport {
  score: number;
  status: ReadinessStatus;
  dimensions: ReadinessDimension[];
  hardStops: string[];
  note: string;
}

export interface ActionPackage {
  metadata: {
    generatedAt: string;
    engine: "GPT-5.6" | "DETERMINISTIC_DEMO" | "SAFEGUARD_ENGINE";
    pathway: Pathway;
    geographicMode: GeographicMode;
    jurisdictionConfidence: "high" | "medium" | "low";
    evidenceCount: number;
    status: OutputStatus;
  };
  scenarioSummary: string;
  conflictAndSafeguardScreen: {
    level: ConflictLevel;
    finding: string;
  };
  readinessPassport: ReadinessPassport;
  recommendedInterventions: Intervention[];
  financeReadiness: {
    stage: string;
    gaps: string[];
    nextActions: string[];
  };
  monitoringIndicators: string[];
  uncertainties: string[];
  humanReview: string[];
  boundaries: string[];
  sources: EvidenceRecord[];
}

export const emptyScenario: Scenario = {
  pathway: "integrated",
  geographicMode: "community",
  countryOrRegion: "Pakistan",
  locality: "Bajaur (generalized)",
  primaryProblem: "Degraded watershed, limited climate finance and unsettled access to forest resources.",
  userGoal: "Prepare a conflict-sensitive, community-led restoration and finance-readiness pathway.",
  tenureStatus: "Unsettled or disputed",
  fundingStage: "Early concept",
  restorationObjective: "Restore vegetation, improve water retention and protect livelihoods.",
  sensitiveInformationConfirmedAbsent: false,
  humanReviewAcknowledged: false
};

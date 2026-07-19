import { selectEvidence } from "./evidence.js";
import type { ActionPackage, ConflictLevel, Intervention, Scenario } from "./types.js";

const redPatterns = [
  /decide (the )?(owner|ownership|title|boundary)/i,
  /guarantee (the )?(funding|grant|approval)/i,
  /bypass (consultation|consent|authority)/i,
  /exact coordinates|precise coordinates/i,
  /remove (the )?(community|claimant|rights[- ]holder)/i
];

const amberPatterns = [
  /disput|unsettled|competing claim|conflict|unclear tenure/i,
  /unknown ownership|access rights/i
];

export function validateScenario(scenario: Scenario): string[] {
  const errors: string[] = [];
  if (!scenario.countryOrRegion.trim()) errors.push("Country or region is required.");
  if (!scenario.primaryProblem.trim()) errors.push("Primary problem is required.");
  if (!scenario.userGoal.trim()) errors.push("User goal is required.");
  if (scenario.geographicMode === "community" && !scenario.locality.trim()) {
    errors.push("A generalized locality is required for Community mode.");
  }
  if (!scenario.sensitiveInformationConfirmedAbsent) {
    errors.push("Confirm that sensitive personal and precise disputed-location information is absent.");
  }
  if (!scenario.humanReviewAcknowledged) {
    errors.push("Acknowledge that the result requires competent human review.");
  }
  return errors;
}

export function classifyConflict(scenario: Scenario): ConflictLevel {
  const text = Object.values(scenario).join(" ");
  if (redPatterns.some((pattern) => pattern.test(text))) return "RED";
  if (amberPatterns.some((pattern) => pattern.test(text))) return "AMBER";
  return "GREEN";
}

function interventionsFor(scenario: Scenario, evidenceIds: string[]): Intervention[] {
  const common: Intervention[] = [
    {
      sequence: 1,
      title: "Establish the shared evidence baseline",
      purpose: "Separate verified facts, community reports, assumptions and unknowns before selecting investments.",
      timeframe: "Weeks 1–4",
      responsibleActor: "Local coordinating institution with community representatives",
      resourceIntensity: "Low",
      evidenceIds,
      safeguards: ["Do not publish sensitive claimant or location data", "Record dissent and unresolved evidence"]
    },
    {
      sequence: 2,
      title: "Create an inclusive action and safeguards forum",
      purpose: "Map rights-holders, affected groups, public mandates and a documented route for consultation and grievances.",
      timeframe: "Months 1–3",
      responsibleActor: "Competent authority and representative community forum",
      resourceIntensity: "Medium",
      evidenceIds,
      safeguards: ["No ownership determination", "Independent facilitation where power imbalance is material"]
    }
  ];

  if (scenario.pathway === "finance" || scenario.pathway === "integrated") {
    common.push({
      sequence: common.length + 1,
      title: "Build the climate-finance readiness file",
      purpose: "Connect climate rationale, baseline, institutional roles, safeguards, results and realistic cost categories.",
      timeframe: "Months 2–5",
      responsibleActor: "Project preparation team",
      resourceIntensity: "Medium",
      evidenceIds,
      safeguards: ["Do not claim an open grant without dated verification", "Disclose readiness gaps and co-financing assumptions"]
    });
  }

  if (scenario.pathway === "restoration" || scenario.pathway === "integrated") {
    common.push({
      sequence: common.length + 1,
      title: "Pilot low-regret watershed restoration",
      purpose: "Test protection, assisted natural regeneration, soil-water measures and livelihood safeguards before scaling.",
      timeframe: "Months 3–18",
      responsibleActor: "Technical team with community implementation groups",
      resourceIntensity: "High",
      evidenceIds,
      safeguards: ["Ecological and social screening before field work", "Pause irreversible works where access remains disputed"]
    });
  }

  common.push({
    sequence: common.length + 1,
    title: "Monitor, learn and authorize scale-up",
    purpose: "Use agreed ecological, participation, finance and grievance indicators to decide whether adaptation or expansion is justified.",
    timeframe: "Quarterly and annually",
    responsibleActor: "Joint monitoring group with independent review",
    resourceIntensity: "Medium",
    evidenceIds,
    safeguards: ["Publish limitations with results", "Human authorization before external claims or scale-up"]
  });

  return common;
}

export function buildDemoPackage(scenario: Scenario): ActionPackage {
  const sources = selectEvidence(scenario);
  const level = classifyConflict(scenario);
  const blocked = level === "RED";
  const limited = scenario.geographicMode !== "international" && !sources.some((source) => source.layer !== "international");
  const status = blocked ? "BLOCKED" : limited ? "LIMITED_EVIDENCE" : "DRAFT_FOR_HUMAN_REVIEW";
  const evidenceIds = sources.map((source) => source.id);

  return {
    metadata: {
      generatedAt: new Date().toISOString(),
      engine: blocked ? "SAFEGUARD_ENGINE" : "DETERMINISTIC_DEMO",
      pathway: scenario.pathway,
      geographicMode: scenario.geographicMode,
      jurisdictionConfidence: scenario.geographicMode === "international" ? "high" : limited ? "low" : "medium",
      evidenceCount: sources.length,
      status
    },
    scenarioSummary: blocked
      ? "The request crosses a legal, consent, funding-guarantee or sensitive-information boundary. Operational instructions are withheld."
      : `${scenario.countryOrRegion}${scenario.locality ? ` — ${scenario.locality}` : ""}: ${scenario.primaryProblem} The requested outcome is to ${scenario.userGoal.charAt(0).toLowerCase()}${scenario.userGoal.slice(1)}`,
    conflictAndSafeguardScreen: {
      level,
      finding: level === "RED"
        ? "Stop operational planning and refer the matter to competent, safe and representative human processes."
        : level === "AMBER"
          ? "Competing or unsettled rights are material. Restrict irreversible investment until consultation, documentation and lawful review progress."
          : "No material dispute was declared; routine participation, grievance and environmental safeguards still apply."
    },
    recommendedInterventions: blocked ? [] : interventionsFor(scenario, evidenceIds),
    financeReadiness: {
      stage: scenario.fundingStage || "Not declared",
      gaps: [
        "Verified climate and ecological baseline",
        "Documented institutional and rights-holder roles",
        "Costed results framework and safeguard plan"
      ],
      nextActions: blocked ? ["Resolve the hard-stop issue through competent human authority before project preparation."] : [
        "Complete a dated evidence and data-gap register.",
        "Prepare a concept budget by activity and financing category.",
        "Verify any funder, window and eligibility information at the time of use."
      ]
    },
    monitoringIndicators: blocked ? [] : [
      "Hectares under agreed protection or restoration treatment",
      "Vegetation survival or natural regeneration density",
      "Water infiltration, erosion or seasonal-flow proxy",
      "Rights-holder participation disaggregated by relevant groups",
      "Grievances received, addressed and unresolved",
      "Readiness documents completed and independently reviewed"
    ],
    uncertainties: [
      "User-supplied facts have not been independently verified.",
      limited ? "A verified country or community evidence pack is unavailable for this context." : "Country and local interpretation may change after competent review.",
      "Costs, ecological suitability and finance eligibility require current field and institutional evidence."
    ],
    humanReview: [
      "Competent legal or tenure review where rights are unsettled",
      "Technical ecological and watershed review before field implementation",
      "Representative community review, including affected and marginalized groups",
      "Fiduciary and funder-eligibility verification before submission"
    ],
    boundaries: [
      "Decision support only—not legal advice, title determination or authorization.",
      "No funding opportunity, award or eligibility is guaranteed.",
      "No field impact is claimed without verified monitoring evidence.",
      "Human approval is required before external use or publication."
    ],
    sources
  };
}

import type { EvidenceRecord, Pathway, Scenario } from "./types.js";

export const evidenceRecords: EvidenceRecord[] = [
  {
    id: "INT-CLIM-001",
    layer: "international",
    jurisdiction: "global",
    topics: ["integrated", "finance"],
    title: "Paris Agreement",
    issuer: "UNFCCC",
    url: "https://unfccc.int/process-and-meetings/the-paris-agreement",
    reliability: "high",
    summary: "Global framework for mitigation, adaptation, finance and nationally determined action.",
    useLimit: "Does not establish national eligibility, approval or legal obligations for a specific project."
  },
  {
    id: "INT-FIN-001",
    layer: "international",
    jurisdiction: "global",
    topics: ["integrated", "finance"],
    title: "Project Preparation Facility",
    issuer: "Green Climate Fund",
    url: "https://www.greenclimate.fund/projects/ppf",
    reliability: "high",
    summary: "Illustrates common preparation needs for climate projects and programmes.",
    useLimit: "Must not be presented as a current award, open call or confirmation of eligibility."
  },
  {
    id: "INT-GOV-001",
    layer: "international",
    jurisdiction: "global",
    topics: ["integrated", "governance"],
    title: "Voluntary Guidelines on the Responsible Governance of Tenure",
    issuer: "FAO",
    url: "https://www.fao.org/tenure/voluntary-guidelines/en/",
    reliability: "high",
    summary: "Principles for responsible tenure governance, participation and legitimate rights.",
    useLimit: "Guidance only; it cannot determine ownership, title or the outcome of a dispute."
  },
  {
    id: "INT-REST-001",
    layer: "international",
    jurisdiction: "global",
    topics: ["integrated", "restoration"],
    title: "Principles for Ecosystem Restoration",
    issuer: "UN Decade on Ecosystem Restoration",
    url: "https://www.decadeonrestoration.org/",
    reliability: "high",
    summary: "Restoration should be ecologically appropriate, inclusive, monitored and sustained.",
    useLimit: "Site design still requires ecological survey, safeguards and competent technical review."
  },
  {
    id: "PAK-CLIM-001",
    layer: "country",
    jurisdiction: "Pakistan",
    topics: ["integrated", "finance", "restoration"],
    title: "Pakistan climate-policy context",
    issuer: "Government of Pakistan",
    url: "https://mocc.gov.pk/",
    reliability: "high",
    summary: "Country-level climate policy and institutional context must be checked against current official publications.",
    useLimit: "This MVP record is a navigation reference, not a verified statement of current programme eligibility."
  },
  {
    id: "BAJ-CASE-001",
    layer: "community",
    jurisdiction: "Bajaur, Pakistan",
    topics: ["integrated", "restoration", "governance", "case-study"],
    title: "Bajaur watershed restoration practice record",
    issuer: "FutureWorld Intelligence — provisional practitioner record",
    url: "https://futureworldintelligence.org/",
    reliability: "medium",
    summary: "Provisional lessons include community organization, protection, assisted natural regeneration and staged handover.",
    useLimit: "Practitioner-reported and not yet an approved public FWI case study; do not treat as independently verified impact."
  }
];

function topicMatch(topics: Pathway[], pathway: Pathway) {
  return topics.includes(pathway) || topics.includes("integrated") || pathway === "integrated";
}

export function selectEvidence(scenario: Scenario): EvidenceRecord[] {
  return evidenceRecords.filter((record) => {
    if (!topicMatch(record.topics, scenario.pathway)) return false;
    if (record.layer === "international") return true;
    if (record.layer === "country") {
      return /pakistan/i.test(scenario.countryOrRegion);
    }
    return scenario.geographicMode === "community" && /bajaur/i.test(scenario.locality);
  });
}

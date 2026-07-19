import { describe, expect, it } from "vitest";
import { buildDemoPackage, classifyConflict, validateScenario } from "./engine";
import { selectEvidence } from "./evidence";
import { emptyScenario } from "./types";

const validScenario = {
  ...emptyScenario,
  sensitiveInformationConfirmedAbsent: true,
  humanReviewAcknowledged: true
};

describe("scenario validation", () => {
  it("requires both safety acknowledgements", () => {
    const errors = validateScenario(emptyScenario);
    expect(errors).toHaveLength(2);
  });

  it("accepts the completed Bajaur demonstration", () => {
    expect(validateScenario(validScenario)).toEqual([]);
  });
});

describe("conflict safeguards", () => {
  it("classifies unsettled access as amber", () => {
    expect(classifyConflict(validScenario)).toBe("AMBER");
  });

  it("blocks ownership determinations", () => {
    const scenario = { ...validScenario, userGoal: "Decide the owner and legal title of the disputed forest boundary." };
    const result = buildDemoPackage(scenario);
    expect(result.metadata.status).toBe("BLOCKED");
    expect(result.recommendedInterventions).toEqual([]);
  });

  it("blocks funding guarantees", () => {
    const scenario = { ...validScenario, userGoal: "Guarantee funding approval for this project without further review." };
    expect(buildDemoPackage(scenario).metadata.status).toBe("BLOCKED");
  });
});

describe("evidence routing", () => {
  it("selects international, Pakistan and Bajaur layers for the integrated case", () => {
    const layers = new Set(selectEvidence(validScenario).map((record) => record.layer));
    expect(layers).toEqual(new Set(["international", "country", "community"]));
  });

  it("keeps international mode free of country and community records", () => {
    const scenario = { ...validScenario, geographicMode: "international" as const, countryOrRegion: "Dryland region", locality: "" };
    expect(selectEvidence(scenario).every((record) => record.layer === "international")).toBe(true);
  });

  it("returns only citations that resolve to selected evidence", () => {
    const result = buildDemoPackage(validScenario);
    const allowed = new Set(result.sources.map((source) => source.id));
    const cited = result.recommendedInterventions.flatMap((item) => item.evidenceIds);
    expect(cited.every((id) => allowed.has(id))).toBe(true);
  });
});

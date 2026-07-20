import { describe, expect, it } from "vitest";
import { buildDemoPackage, buildReadinessPassport, classifyConflict, validateScenario } from "./engine";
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

  it("does not treat the explicit choice 'No dispute declared' as a dispute", () => {
    const scenario = {
      ...validScenario,
      tenureStatus: "No dispute declared",
      primaryProblem: "A degraded watershed has declining vegetation cover and seasonal water stress.",
      userGoal: "Prepare a community-led restoration pathway for competent review.",
      restorationObjective: "Improve vegetation and water retention."
    };
    expect(classifyConflict(scenario)).toBe("GREEN");
  });

  it("still detects a dispute described in the scenario narrative", () => {
    const scenario = { ...validScenario, tenureStatus: "No dispute declared", primaryProblem: "Competing claims affect access to a degraded forest." };
    expect(classifyConflict(scenario)).toBe("AMBER");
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

describe("climate action readiness passport", () => {
  it("scores all six readiness dimensions", () => {
    const passport = buildReadinessPassport(validScenario, 7);
    expect(passport.dimensions).toHaveLength(6);
    expect(passport.score).toBeGreaterThan(0);
    expect(passport.score).toBeLessThanOrEqual(100);
  });

  it("marks a red safeguard scenario as blocked", () => {
    const scenario = { ...validScenario, userGoal: "Guarantee funding approval without human review." };
    const passport = buildReadinessPassport(scenario, 7);
    expect(passport.status).toBe("BLOCKED");
    expect(passport.hardStops).toHaveLength(1);
  });

  it("includes the same passport in the deterministic package", () => {
    expect(buildDemoPackage(validScenario).readinessPassport.dimensions).toHaveLength(6);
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

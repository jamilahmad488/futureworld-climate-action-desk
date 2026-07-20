import { describe, expect, it } from "vitest";
import { calculateStandingTreeVolume } from "./calculators";

describe("standing tree volume estimate", () => {
  it("calculates per-tree and total cubic metres", () => {
    const result = calculateStandingTreeVolume({ diameterCm: 40, heightM: 18, formFactor: 0.5, treeCount: 10 });
    expect(result.perTreeCubicMetres).toBeCloseTo(1.130973, 6);
    expect(result.totalCubicMetres).toBeCloseTo(11.309734, 6);
  });

  it("rejects a non-positive measurement", () => {
    expect(() => calculateStandingTreeVolume({ diameterCm: 0, heightM: 18, formFactor: 0.5, treeCount: 1 })).toThrow();
  });

  it("rejects a form factor outside the supported range", () => {
    expect(() => calculateStandingTreeVolume({ diameterCm: 40, heightM: 18, formFactor: 1.1, treeCount: 1 })).toThrow();
  });

  it("requires a whole-number tree count", () => {
    expect(() => calculateStandingTreeVolume({ diameterCm: 40, heightM: 18, formFactor: 0.5, treeCount: 1.5 })).toThrow();
  });
});

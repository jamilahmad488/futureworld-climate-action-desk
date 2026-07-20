export interface StandingTreeInputs {
  diameterCm: number;
  heightM: number;
  formFactor: number;
  treeCount: number;
}

export interface StandingTreeEstimate {
  perTreeCubicMetres: number;
  totalCubicMetres: number;
}

export function calculateStandingTreeVolume(inputs: StandingTreeInputs): StandingTreeEstimate {
  const { diameterCm, heightM, formFactor, treeCount } = inputs;
  if (![diameterCm, heightM, formFactor, treeCount].every(Number.isFinite)) {
    throw new Error("All calculator inputs must be finite numbers.");
  }
  if (diameterCm <= 0 || heightM <= 0 || treeCount <= 0) {
    throw new Error("Diameter, height and tree count must be greater than zero.");
  }
  if (formFactor <= 0 || formFactor > 1) {
    throw new Error("Form factor must be greater than zero and no more than one.");
  }
  if (!Number.isInteger(treeCount)) {
    throw new Error("Tree count must be a whole number.");
  }

  const diameterM = diameterCm / 100;
  const perTreeCubicMetres = (Math.PI / 4) * diameterM ** 2 * heightM * formFactor;
  return {
    perTreeCubicMetres,
    totalCubicMetres: perTreeCubicMetres * treeCount
  };
}

import { describe, it, expect } from "@jest/globals";

/**

Simple points calc unit test
*/
function calcPointsForChallenge(key) {
  if (key === "plant_sapling") return 100;
  if (key === "waste_audit_week") return 50;
  return 10;
}

describe("points calc", () => {
  it("gives 100 for planting", () => {
    expect(calcPointsForChallenge("plant_sapling")).toBe(100);
  });
  it("gives 50 for waste audit", () => {
    expect(calcPointsForChallenge("waste_audit_week")).toBe(50);
  });
});
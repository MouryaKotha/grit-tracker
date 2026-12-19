import { describe, expect, it } from "vitest";
import { recommendPlan } from "./recommend";
import { TEMPLATE_PLANS } from "./data/templates";

describe("recommendPlan", () => {
  const slugs = new Set(TEMPLATE_PLANS.map((p) => p.slug));
  const cases: [number, string, string | undefined, string][] = [
    [2, "advanced", undefined, "beginner-full-body-3"],
    [3, "intermediate", undefined, "beginner-full-body-3"],
    [4, "beginner", undefined, "beginner-upper-lower-4"],
    [6, "beginner", undefined, "beginner-upper-lower-4"],
    [4, "intermediate", undefined, "intermediate-upper-lower-4"],
    [5, "intermediate", undefined, "intermediate-ppl-5"],
    [5, "advanced", "build_muscle", "advanced-body-part-split-5"],
    [5, "advanced", "get_stronger", "advanced-power-hypertrophy-5"],
    [6, "intermediate", undefined, "intermediate-ppl-6"],
    [6, "advanced", "build_muscle", "arnold-split-6"],
    [7, "advanced", "get_stronger", "intermediate-ppl-6"],
  ];
  it.each(cases)("%i days, %s, %s -> %s", (days, level, goal, expected) => {
    const r = recommendPlan({ trainingDaysPerWeek: days, experienceLevel: level, fitnessGoal: goal });
    expect(r.slug).toBe(expected);
    expect(slugs.has(r.slug)).toBe(true);
    expect(r.reason).not.toMatch(/—/);
  });
  it("defaults sensibly with missing answers", () => {
    expect(recommendPlan({ trainingDaysPerWeek: null, experienceLevel: null }).slug).toBe("beginner-full-body-3");
  });
});

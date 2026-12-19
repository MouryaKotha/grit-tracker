import type { ExperienceLevel, FitnessGoal, TrainingStyle } from "@/lib/domain";

export type RecommendationInput = {
  trainingDaysPerWeek: number | null;
  experienceLevel: ExperienceLevel | string | null;
  fitnessGoal?: FitnessGoal | string | null;
  trainingStyle?: TrainingStyle | string | null;
};

export type Recommendation = { slug: string; reason: string };

/**
 * Picks a built-in plan from onboarding answers. Deliberately simple and
 * transparent: the reason string is shown to the user.
 */
export function recommendPlan(input: RecommendationInput): Recommendation {
  const days = Math.min(Math.max(input.trainingDaysPerWeek ?? 3, 1), 7);
  const level = input.experienceLevel ?? "beginner";
  const strengthBias = input.fitnessGoal === "get_stronger" || input.trainingStyle === "strength" || input.trainingStyle === "powerbuilding";

  if (days <= 3) {
    return { slug: "beginner-full-body-3", reason: `You can train ${days} day${days === 1 ? "" : "s"} a week, so full body sessions hit every muscle often enough.` };
  }
  if (level === "beginner") {
    return {
      slug: "beginner-upper-lower-4",
      reason:
        days > 4
          ? "You have the time for more days, but four well recovered sessions will move a newer lifter further than five or six."
          : "Four days lets you train each muscle twice a week with simple, stable lifts.",
    };
  }
  if (days === 4) {
    return { slug: "intermediate-upper-lower-4", reason: "Heavy and volume days for each half of the body fit four sessions well." };
  }
  if (days === 5) {
    if (level === "advanced") {
      return strengthBias
        ? { slug: "advanced-power-hypertrophy-5", reason: "Two heavy days and three volume days suit an experienced lifter chasing strength." }
        : { slug: "advanced-body-part-split-5", reason: "A body-part split gives an experienced lifter the volume per muscle they need." };
    }
    return { slug: "intermediate-ppl-5", reason: "Push, pull, legs plus an upper and lower day trains everything twice in five sessions." };
  }
  if (level === "advanced" && !strengthBias) {
    return { slug: "arnold-split-6", reason: "Six days and plenty of experience: the Arnold split delivers high volume with built-in pairing." };
  }
  return { slug: "intermediate-ppl-6", reason: "Six days fits push, pull, legs twice, with heavier and lighter variations." };
}

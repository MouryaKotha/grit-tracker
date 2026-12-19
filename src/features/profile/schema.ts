import { z } from "zod";
import {
  ACTIVITY_LEVELS,
  AVAILABLE_EQUIPMENT,
  EXPERIENCE_LEVELS,
  FITNESS_GOALS,
  MUSCLE_REGION_KEYS,
  TRAINING_STYLES,
  UNIT_SYSTEMS,
} from "@/lib/domain";

const num = (label: string) => z.number({ error: `Enter your ${label}.` }).refine((n) => Number.isFinite(n), `Enter your ${label}.`);

/**
 * Training profile. Height and weight are always canonical (cm / kg); the UI
 * converts for people who prefer imperial units.
 */
export const profileSchema = z.object({
  displayName: z.string().trim().min(1, "Tell us what to call you.").max(60, "Keep it under 60 characters."),
  unitSystem: z.enum(UNIT_SYSTEMS),
  age: num("age").pipe(z.number().int("Use whole years.").min(13, "GRIT is for people aged 13 and over.").max(100, "Enter an age of 100 or less.")),
  heightCm: num("height").pipe(z.number().min(100, "Height looks too low.").max(250, "Height looks too high.")),
  weightKg: num("weight").pipe(z.number().min(30, "Weight looks too low.").max(350, "Weight looks too high.")),
  fitnessGoal: z.enum(FITNESS_GOALS, { error: "Pick a goal." }),
  experienceLevel: z.enum(EXPERIENCE_LEVELS, { error: "Pick your experience level." }),
  trainingStyle: z.enum(TRAINING_STYLES, { error: "Pick a training style." }),
  trainingDaysPerWeek: z.number({ error: "Pick how many days." }).int().min(1).max(7),
  sessionDurationMinutes: z.number({ error: "Pick a session length." }).int().min(15).max(180),
  activityLevel: z.enum(ACTIVITY_LEVELS, { error: "Pick an activity level." }),
  equipment: z.array(z.enum(AVAILABLE_EQUIPMENT)).max(AVAILABLE_EQUIPMENT.length),
  targetMuscles: z.array(z.enum(MUSCLE_REGION_KEYS as [string, ...string[]])).max(MUSCLE_REGION_KEYS.length),
  limitations: z.string().trim().max(1000, "Keep this under 1000 characters.").optional().default(""),
  timezone: z.string().max(64).optional(),
});

export type ProfileInput = z.input<typeof profileSchema>;
export type ProfileValues = z.output<typeof profileSchema>;

/** Fields shown on each onboarding step, in order. */
export const ONBOARDING_STEPS = [
  { key: "basics", title: "The basics", fields: ["displayName", "unitSystem", "age", "heightCm", "weightKg"] },
  { key: "goal", title: "Your goal", fields: ["fitnessGoal", "experienceLevel", "trainingStyle"] },
  { key: "schedule", title: "Your schedule", fields: ["trainingDaysPerWeek", "sessionDurationMinutes", "activityLevel"] },
  { key: "setup", title: "Your setup", fields: ["equipment", "targetMuscles"] },
  { key: "limits", title: "Anything to work around", fields: ["limitations"] },
] as const satisfies ReadonlyArray<{ key: string; title: string; fields: ReadonlyArray<keyof ProfileInput> }>;

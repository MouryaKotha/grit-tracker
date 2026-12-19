import { z } from "zod";
import { DIFFICULTIES, EQUIPMENT, MECHANICS, MUSCLE_GROUPS } from "@/lib/domain";

export const customExerciseSchema = z
  .object({
    name: z.string().trim().min(2, "Use at least 2 characters.").max(80, "Keep it under 80 characters."),
    description: z.string().trim().max(500, "Keep it under 500 characters.").optional().default(""),
    primaryMuscles: z.array(z.enum(MUSCLE_GROUPS)).min(1, "Pick at least one primary muscle.").max(4, "Pick up to 4."),
    secondaryMuscles: z.array(z.enum(MUSCLE_GROUPS)).max(6, "Pick up to 6."),
    equipment: z.enum(EQUIPMENT, { error: "Pick the equipment." }),
    difficulty: z.enum(DIFFICULTIES),
    mechanic: z.enum(MECHANICS),
    repRangeMin: z.number({ error: "Required." }).int().min(1).max(100),
    repRangeMax: z.number({ error: "Required." }).int().min(1).max(100),
    restSecondsMin: z.number({ error: "Required." }).int().min(0).max(900),
    restSecondsMax: z.number({ error: "Required." }).int().min(0).max(900),
    instructions: z.string().max(3000).optional().default(""),
  })
  .refine((v) => v.repRangeMax >= v.repRangeMin, { path: ["repRangeMax"], message: "Must be at least the minimum." })
  .refine((v) => v.restSecondsMax >= v.restSecondsMin, { path: ["restSecondsMax"], message: "Must be at least the minimum." });

export type CustomExerciseInput = z.input<typeof customExerciseSchema>;
export type CustomExerciseValues = z.output<typeof customExerciseSchema>;

/** One instruction per line, trimmed, blank lines dropped, at most 12 steps. */
export function parseInstructions(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.replace(/^\s*(\d+[.)]|[-*])\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 12)
    .map((l) => l.slice(0, 300));
}

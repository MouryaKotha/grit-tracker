import { z } from "zod";

export const routineExerciseSchema = z
  .object({
    exerciseId: z.uuid("Pick an exercise."),
    sets: z.number({ error: "Required." }).int().min(1, "At least 1 set.").max(20, "20 sets max."),
    repMin: z.number({ error: "Required." }).int().min(1).max(100),
    repMax: z.number({ error: "Required." }).int().min(1).max(100),
    restSeconds: z.number({ error: "Required." }).int().min(0).max(900, "15 minutes max."),
    notes: z.string().trim().max(500, "Keep notes under 500 characters.").optional().default(""),
  })
  .refine((v) => v.repMax >= v.repMin, { path: ["repMax"], message: "Must be at least the minimum." });

export const routineSchema = z.object({
  name: z.string().trim().min(1, "Give the routine a name.").max(80, "Keep it under 80 characters."),
  description: z.string().trim().max(500, "Keep it under 500 characters.").optional().default(""),
  exercises: z.array(routineExerciseSchema).max(50, "A routine can hold at most 50 exercises."),
});

export type RoutineInput = z.input<typeof routineSchema>;
export type RoutineValues = z.output<typeof routineSchema>;

/** Shape expected by the save_routine Postgres function. */
export function toRpcExercises(values: RoutineValues) {
  return values.exercises.map((e) => ({
    exercise_id: e.exerciseId,
    sets: e.sets,
    rep_min: e.repMin,
    rep_max: e.repMax,
    rest_seconds: e.restSeconds,
    notes: e.notes || null,
  }));
}

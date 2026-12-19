import { z } from "zod";

export const setUpdateSchema = z.object({
  weightKg: z.number().min(0).max(1000).nullable(),
  reps: z.number().int().min(0).max(1000).nullable(),
  completed: z.boolean(),
});
export type SetUpdate = z.infer<typeof setUpdateSchema>;

export const startWorkoutSchema = z.object({
  routineId: z.uuid().optional(),
  planId: z.uuid().optional(),
});

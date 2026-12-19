/**
 * Database types. `database.generated.ts` is produced by `npm run db:types`
 * against the local Supabase stack. Re-run it after every migration.
 */
import type { Database as Generated } from "./database.generated";

export type Database = Generated;
export type Tables<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Update"];

export type Profile = Tables<"profiles">;
export type UserPreferences = Tables<"user_preferences">;
export type Exercise = Tables<"exercises">;
export type Routine = Tables<"routines">;
export type RoutineExercise = Tables<"routine_exercises">;
export type TrainingPlan = Tables<"training_plans">;
export type PlanDay = Tables<"plan_days">;
export type WorkoutSession = Tables<"workout_sessions">;
export type WorkoutSet = Tables<"workout_sets">;
export type BodyweightLog = Tables<"bodyweight_logs">;

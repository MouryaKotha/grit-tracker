import "server-only";
import { createClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";

export async function getWorkout(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("workout_sessions")
    .select("id, name, started_at, completed_at, routine_id, workout_sets(id, exercise_id, exercise_name, exercise_position, set_number, target_rep_min, target_rep_max, rest_seconds, weight_kg, reps, completed, exercises(slug))")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    if (error.code === "22P02") return null;
    logger.error("getWorkout failed", { error, id });
    throw new Error("Could not load workout.");
  }
  return data;
}
export type WorkoutDetail = NonNullable<Awaited<ReturnType<typeof getWorkout>>>;

/** Last completed performance per exercise, used as hints while logging. */
export async function getPreviousPerformance(exerciseIds: string[], excludeSessionId: string) {
  if (!exerciseIds.length) return {};
  const supabase = await createClient();
  const { data } = await supabase
    .from("workout_sets")
    .select("exercise_id, set_number, weight_kg, reps, session_id, completed_at")
    .in("exercise_id", exerciseIds)
    .eq("completed", true)
    .neq("session_id", excludeSessionId)
    .order("completed_at", { ascending: false })
    .limit(400);
  const result: Record<string, { setNumber: number; weightKg: number | null; reps: number | null }[]> = {};
  const sessionFor: Record<string, string> = {};
  for (const s of data ?? []) {
    if (!s.exercise_id) continue;
    sessionFor[s.exercise_id] ??= s.session_id;
    if (sessionFor[s.exercise_id] !== s.session_id) continue;
    (result[s.exercise_id] ??= []).push({ setNumber: s.set_number, weightKg: s.weight_kg == null ? null : Number(s.weight_kg), reps: s.reps });
  }
  for (const k of Object.keys(result)) result[k].sort((a, b) => a.setNumber - b.setNumber);
  return result;
}

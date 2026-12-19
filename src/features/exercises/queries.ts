import "server-only";
import { createClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";
import type { Exercise } from "@/types/database";
import { escapeLike, expandMuscles, type ExerciseFilters } from "./filters";

export type ExerciseListItem = Exercise & { is_favorite: boolean };

const COLUMNS = "*, favorite_exercises(exercise_id)";

type Row = Exercise & { favorite_exercises: { exercise_id: string }[] | null };
const withFavorite = (r: Row): ExerciseListItem => {
  const { favorite_exercises, ...rest } = r;
  return { ...rest, is_favorite: (favorite_exercises?.length ?? 0) > 0 };
};

export async function listExercises(filters: ExerciseFilters): Promise<ExerciseListItem[]> {
  const supabase = await createClient();
  let query = supabase
    .from("exercises")
    .select(filters.favorites ? "*, favorite_exercises!inner(exercise_id)" : COLUMNS)
    .order("name")
    .limit(500);

  if (filters.q) query = query.ilike("name", `%${escapeLike(filters.q)}%`);
  const muscles = expandMuscles(filters);
  if (muscles.length) query = query.overlaps("primary_muscles", muscles);
  if (filters.equipment.length) query = query.in("equipment", filters.equipment);
  if (filters.difficulty.length) query = query.in("difficulty", filters.difficulty);
  if (filters.mechanic) query = query.eq("mechanic", filters.mechanic);
  if (filters.custom) query = query.not("owner_id", "is", null);

  const { data, error } = await query;
  if (error) {
    logger.error("listExercises failed", { error });
    throw new Error("Could not load exercises.");
  }
  return (data as unknown as Row[]).map(withFavorite);
}

/** Compact list for pickers (routine builder, workout logger). */
export async function listExerciseOptions() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("exercises")
    .select("id, slug, name, equipment, primary_muscles, mechanic, rep_range_min, rep_range_max, rest_seconds_min, rest_seconds_max, owner_id")
    .order("name")
    .limit(1000);
  if (error) {
    logger.error("listExerciseOptions failed", { error });
    throw new Error("Could not load exercises.");
  }
  return data;
}
export type ExerciseOption = Awaited<ReturnType<typeof listExerciseOptions>>[number];

export async function getExerciseBySlug(slug: string): Promise<ExerciseListItem | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("exercises").select(COLUMNS).eq("slug", slug).maybeSingle();
  if (error) {
    logger.error("getExerciseBySlug failed", { error, slug });
    throw new Error("Could not load exercise.");
  }
  return data ? withFavorite(data as unknown as Row) : null;
}

/** Best completed set for an exercise, for the detail page. */
export async function getExerciseHistory(exerciseId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("workout_sets")
    .select("weight_kg, reps, completed_at")
    .eq("exercise_id", exerciseId)
    .eq("completed", true)
    .order("completed_at", { ascending: false })
    .limit(50);
  return data ?? [];
}

export async function getRelatedExercises(exercise: Exercise, limit = 4) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("exercises")
    .select("id, slug, name, equipment, mechanic")
    .overlaps("primary_muscles", exercise.primary_muscles)
    .neq("id", exercise.id)
    .order("name")
    .limit(limit);
  return data ?? [];
}

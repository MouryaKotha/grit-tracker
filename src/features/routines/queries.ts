import "server-only";
import { createClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";

export async function listMyRoutines() {
  const supabase = await createClient();
  const user = (await supabase.auth.getUser()).data.user;
  if (!user) return [];
  const { data, error } = await supabase
    .from("routines")
    .select("id, name, description, updated_at, routine_exercises(sets, exercises(name, primary_muscles)), plan_days(weekday, training_plans(id, name))")
    .eq("owner_id", user.id)
    .order("updated_at", { ascending: false });
  if (error) {
    logger.error("listMyRoutines failed", { error });
    throw new Error("Could not load routines.");
  }
  return data.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    updatedAt: r.updated_at,
    exerciseCount: r.routine_exercises.length,
    setCount: r.routine_exercises.reduce((n, e) => n + e.sets, 0),
    exerciseNames: r.routine_exercises.map((e) => e.exercises?.name).filter(Boolean) as string[],
    muscles: [...new Set(r.routine_exercises.flatMap((e) => e.exercises?.primary_muscles ?? []))],
    plans: [...new Map(r.plan_days.filter((d) => d.training_plans).map((d) => [d.training_plans!.id, d.training_plans!.name])).values()],
  }));
}
export type RoutineSummary = Awaited<ReturnType<typeof listMyRoutines>>[number];

export async function getRoutine(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("routines")
    .select("id, owner_id, name, description, routine_exercises(id, position, sets, rep_min, rep_max, rest_seconds, notes, exercise_id, exercises(id, slug, name, equipment, primary_muscles))")
    .eq("id", id)
    .order("position", { referencedTable: "routine_exercises" })
    .maybeSingle();
  if (error) {
    if (error.code === "22P02") return null;
    logger.error("getRoutine failed", { error, id });
    throw new Error("Could not load routine.");
  }
  return data;
}
export type RoutineDetail = NonNullable<Awaited<ReturnType<typeof getRoutine>>>;

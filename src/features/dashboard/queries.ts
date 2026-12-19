import "server-only";
import { createClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";
import type { Viewer } from "@/lib/auth/session";
import { getActivePlan } from "@/features/plans/queries";
import {
  computeConsistency,
  isoWeekdayInTz,
  localDate,
  safeTz,
  summarizeSession,
  weekStartInTz,
  type SessionWithSets,
  type WeekSummary,
} from "./metrics";

export async function getDashboardData(viewer: Viewer) {
  const supabase = await createClient();
  const tz = safeTz(viewer.preferences.timezone);
  const now = new Date();
  const todayWeekday = isoWeekdayInTz(now, tz);
  const weekStart = weekStartInTz(now, tz);
  const since = new Date(now.getTime() - 120 * 86400_000).toISOString().slice(0, 10);

  const [plan, active, weekly, recent, prs, bodyweight] = await Promise.all([
    getActivePlan(viewer.id),
    supabase.from("workout_sessions").select("id, name, started_at, workout_sets(completed)").is("completed_at", null).maybeSingle(),
    supabase.rpc("weekly_training_summary", { p_weeks: 8, p_tz: tz }),
    supabase
      .from("workout_sessions")
      .select("id, name, started_at, completed_at, workout_sets(weight_kg, reps, completed)")
      .not("completed_at", "is", null)
      .order("started_at", { ascending: false })
      .limit(20),
    supabase.rpc("personal_records", { p_limit: 6 }),
    supabase.from("bodyweight_logs").select("logged_on, weight_kg").gte("logged_on", since).order("logged_on"),
  ]);

  for (const [name, r] of Object.entries({ active, weekly, recent, prs, bodyweight })) {
    if (r.error) logger.error("Dashboard query failed", { query: name, error: r.error });
  }

  const weeks: WeekSummary[] = (weekly.data ?? []).map((w) => ({
    week_start: w.week_start,
    workouts: w.workouts,
    sets: w.sets,
    volume_kg: Number(w.volume_kg),
  }));

  const target = plan?.plan_days.length || viewer.profile.training_days_per_week || 3;
  const sessions = (recent.data ?? []) as SessionWithSets[];

  // Weekdays this week that already have a completed workout.
  const completedWeekdays = sessions
    .filter((s) => weekStartInTz(new Date(s.started_at), tz) === weekStart)
    .map((s) => isoWeekdayInTz(new Date(s.started_at), tz));

  const todayDay = plan?.plan_days.find((d) => d.weekday === todayWeekday) ?? null;
  const today = localDate(now, tz);
  const doneToday = sessions.some((s) => localDate(new Date(s.started_at), tz) === today);

  return {
    tz,
    todayWeekday,
    plan,
    todayRoutine: todayDay?.routines ?? null,
    doneToday,
    active: active.data
      ? {
          id: active.data.id,
          name: active.data.name,
          startedAt: active.data.started_at,
          done: active.data.workout_sets.filter((s) => s.completed).length,
          total: active.data.workout_sets.length,
        }
      : null,
    weeks,
    consistency: computeConsistency(weeks, target),
    completedWeekdays,
    history: sessions.slice(0, 6).map(summarizeSession),
    totalWorkouts: sessions.length,
    prs: (prs.data ?? []).map((p) => ({ ...p, best_weight_kg: Number(p.best_weight_kg), best_e1rm_kg: Number(p.best_e1rm_kg) })),
    bodyweight: (bodyweight.data ?? []).map((b) => ({ logged_on: b.logged_on, weight_kg: Number(b.weight_kg) })),
  };
}
export type DashboardData = Awaited<ReturnType<typeof getDashboardData>>;

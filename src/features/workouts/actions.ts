"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/session";
import { fail, fromDbError, fromZodError, ok, type ActionResult } from "@/lib/action-result";
import { setUpdateSchema, startWorkoutSchema, type SetUpdate } from "./schema";

const uuid = z.uuid();

async function authed() {
  const user = await getCurrentUser();
  return user ? { user, supabase: await createClient() } : null;
}

export async function startWorkoutAction(input: { routineId?: string; planId?: string }): Promise<ActionResult<never>> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  const parsed = startWorkoutSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const { data, error } = await ctx.supabase.rpc("start_workout", {
    p_routine_id: (parsed.data.routineId ?? null) as string,
    p_plan_id: (parsed.data.planId ?? null) as string,
  });
  if (error) return fromDbError(error, "startWorkout");
  revalidatePath("/", "layout");
  redirect(`/workout/${data}`);
}

export async function updateSetAction(setId: string, update: SetUpdate): Promise<ActionResult> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(setId).success) return fail("Invalid set.");
  const parsed = setUpdateSchema.safeParse(update);
  if (!parsed.success) return fromZodError(parsed.error);
  if (parsed.data.completed && parsed.data.reps == null) return fail("Enter reps before completing the set.");
  const { error } = await ctx.supabase
    .from("workout_sets")
    .update({
      weight_kg: parsed.data.weightKg,
      reps: parsed.data.reps,
      completed: parsed.data.completed,
      completed_at: parsed.data.completed ? new Date().toISOString() : null,
    })
    .eq("id", setId);
  if (error) return fromDbError(error, "updateSet");
  return ok(undefined);
}

async function assertActive(supabase: Awaited<ReturnType<typeof createClient>>, sessionId: string) {
  const { data } = await supabase.from("workout_sessions").select("id, completed_at").eq("id", sessionId).maybeSingle();
  return data && !data.completed_at;
}

export async function addSetAction(sessionId: string, exercisePosition: number): Promise<ActionResult<{ id: string; setNumber: number }>> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(sessionId).success) return fail("Invalid workout.");
  if (!(await assertActive(ctx.supabase, sessionId))) return fail("This workout is already finished.");
  const { data: last, error: lastErr } = await ctx.supabase
    .from("workout_sets")
    .select("exercise_id, exercise_name, set_number, target_rep_min, target_rep_max, rest_seconds, weight_kg")
    .eq("session_id", sessionId)
    .eq("exercise_position", exercisePosition)
    .order("set_number", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (lastErr) return fromDbError(lastErr, "addSet.last");
  if (!last) return fail("Exercise not found in this workout.");
  if (last.set_number >= 30) return fail("30 sets is the limit for one exercise.");
  const { data, error } = await ctx.supabase
    .from("workout_sets")
    .insert({
      session_id: sessionId,
      owner_id: ctx.user.id,
      exercise_id: last.exercise_id,
      exercise_name: last.exercise_name,
      exercise_position: exercisePosition,
      set_number: last.set_number + 1,
      target_rep_min: last.target_rep_min,
      target_rep_max: last.target_rep_max,
      rest_seconds: last.rest_seconds,
      weight_kg: last.weight_kg,
    })
    .select("id, set_number")
    .single();
  if (error) return fromDbError(error, "addSet");
  return ok({ id: data.id, setNumber: data.set_number });
}

export async function removeSetAction(setId: string): Promise<ActionResult> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(setId).success) return fail("Invalid set.");
  const { error } = await ctx.supabase.from("workout_sets").delete().eq("id", setId);
  if (error) return fromDbError(error, "removeSet");
  return ok(undefined);
}

export async function addExercisesToWorkoutAction(
  sessionId: string,
  exercises: { id: string; name: string; repMin: number; repMax: number; restSeconds: number }[],
): Promise<ActionResult> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(sessionId).success) return fail("Invalid workout.");
  const list = z
    .array(z.object({ id: z.uuid(), name: z.string().min(1).max(80), repMin: z.number().int().min(1).max(100), repMax: z.number().int().min(1).max(100), restSeconds: z.number().int().min(0).max(900) }))
    .min(1)
    .max(20)
    .safeParse(exercises);
  if (!list.success) return fromZodError(list.error);
  if (!(await assertActive(ctx.supabase, sessionId))) return fail("This workout is already finished.");

  const { data: maxRow } = await ctx.supabase
    .from("workout_sets")
    .select("exercise_position")
    .eq("session_id", sessionId)
    .order("exercise_position", { ascending: false })
    .limit(1)
    .maybeSingle();
  let position = maxRow ? maxRow.exercise_position + 1 : 0;
  if (position + list.data.length > 50) return fail("A workout can hold at most 50 exercises.");

  const rows = list.data.flatMap((e) => {
    const pos = position++;
    return [1, 2, 3].map((n) => ({
      session_id: sessionId,
      owner_id: ctx.user.id,
      exercise_id: e.id,
      exercise_name: e.name,
      exercise_position: pos,
      set_number: n,
      target_rep_min: e.repMin,
      target_rep_max: Math.max(e.repMin, e.repMax),
      rest_seconds: e.restSeconds,
    }));
  });
  const { error } = await ctx.supabase.from("workout_sets").insert(rows);
  if (error) return fromDbError(error, "addExercisesToWorkout");
  revalidatePath(`/workout/${sessionId}`);
  return ok(undefined);
}

export async function renameWorkoutAction(sessionId: string, name: string): Promise<ActionResult> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  const parsed = z.object({ id: z.uuid(), name: z.string().trim().min(1).max(80) }).safeParse({ id: sessionId, name });
  if (!parsed.success) return fail("Use 1 to 80 characters.");
  const { error } = await ctx.supabase.from("workout_sessions").update({ name: parsed.data.name }).eq("id", sessionId);
  if (error) return fromDbError(error, "renameWorkout");
  return ok(undefined);
}

export async function finishWorkoutAction(sessionId: string): Promise<ActionResult> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(sessionId).success) return fail("Invalid workout.");
  const { count } = await ctx.supabase
    .from("workout_sets")
    .select("id", { count: "exact", head: true })
    .eq("session_id", sessionId)
    .eq("completed", true);
  if (!count) return fail("Complete at least one set before finishing, or discard the workout.");
  const { error } = await ctx.supabase.rpc("finish_workout", { p_session_id: sessionId });
  if (error) return fromDbError(error, "finishWorkout");
  revalidatePath("/", "layout");
  redirect(`/dashboard?finished=${sessionId}`);
}

export async function discardWorkoutAction(sessionId: string): Promise<ActionResult> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(sessionId).success) return fail("Invalid workout.");
  const { error } = await ctx.supabase.from("workout_sessions").delete().eq("id", sessionId).is("completed_at", null);
  if (error) return fromDbError(error, "discardWorkout");
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logBodyweightAction(weightKg: number, loggedOn?: string): Promise<ActionResult> {
  const ctx = await authed();
  if (!ctx) return fail("Your session has expired. Sign in again.");
  const parsed = z
    .object({ weightKg: z.number().min(30).max(350), loggedOn: z.iso.date().optional() })
    .safeParse({ weightKg, loggedOn });
  if (!parsed.success) return fail("Enter a bodyweight between 30 and 350 kg.");
  const day = parsed.data.loggedOn ?? new Date().toISOString().slice(0, 10);
  const w = Math.round(parsed.data.weightKg * 10) / 10;
  const { error } = await ctx.supabase
    .from("bodyweight_logs")
    .upsert({ owner_id: ctx.user.id, logged_on: day, weight_kg: w }, { onConflict: "owner_id,logged_on" });
  if (error) return fromDbError(error, "logBodyweight");
  await ctx.supabase.from("profiles").update({ weight_kg: w }).eq("id", ctx.user.id);
  revalidatePath("/dashboard");
  return ok(undefined, "Bodyweight logged.");
}

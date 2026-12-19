"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/session";
import { fail, fromDbError, fromZodError, ok, type ActionResult } from "@/lib/action-result";
import { routineSchema, toRpcExercises, type RoutineInput } from "./schema";

const uuid = z.uuid();

function revalidateRoutines() {
  revalidatePath("/routines", "layout");
  revalidatePath("/plans", "layout");
  revalidatePath("/dashboard");
}

export async function saveRoutineAction(routineId: string | null, input: RoutineInput): Promise<ActionResult<{ id: string }>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (routineId && !uuid.safeParse(routineId).success) return fail("Invalid routine.");
  const parsed = routineSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("save_routine", {
    // null creates a new routine; the generated type does not model nullable args.
    p_routine_id: routineId as string,
    p_name: parsed.data.name,
    p_description: parsed.data.description ?? "",
    p_exercises: toRpcExercises(parsed.data),
  });
  if (error) return fromDbError(error, "saveRoutine");
  revalidateRoutines();
  return ok({ id: data as string }, "Routine saved.");
}

export async function deleteRoutineAction(routineId: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(routineId).success) return fail("Invalid routine.");
  const supabase = await createClient();
  const { data, error } = await supabase.from("routines").delete().eq("id", routineId).eq("owner_id", user.id).select("id");
  if (error) return fromDbError(error, "deleteRoutine");
  if (!data?.length) return fail("Routine not found.");
  revalidateRoutines();
  return ok(undefined, "Routine deleted.");
}

export async function duplicateRoutineAction(routineId: string): Promise<ActionResult<{ id: string }>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(routineId).success) return fail("Invalid routine.");
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("duplicate_routine", { p_routine_id: routineId });
  if (error) return fromDbError(error, "duplicateRoutine");
  revalidateRoutines();
  return ok({ id: data as string }, "Routine duplicated.");
}

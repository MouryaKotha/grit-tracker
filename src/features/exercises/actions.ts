"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/session";
import { fail, fromDbError, fromZodError, ok, type ActionResult } from "@/lib/action-result";
import { slugify } from "@/lib/utils";
import { customExerciseSchema, parseInstructions, type CustomExerciseInput } from "./schema";

const uuid = z.uuid();

export async function toggleFavoriteAction(exerciseId: string, favorite: boolean): Promise<ActionResult<{ favorite: boolean }>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(exerciseId).success) return fail("Invalid exercise.");
  const supabase = await createClient();
  const { error } = favorite
    ? await supabase.from("favorite_exercises").upsert({ user_id: user.id, exercise_id: exerciseId }, { onConflict: "user_id,exercise_id", ignoreDuplicates: true })
    : await supabase.from("favorite_exercises").delete().eq("user_id", user.id).eq("exercise_id", exerciseId);
  if (error) return fromDbError(error, "toggleFavorite");
  revalidatePath("/exercises", "layout");
  return ok({ favorite });
}

function toRow(v: ReturnType<typeof customExerciseSchema.parse>) {
  return {
    name: v.name,
    description: v.description || null,
    primary_muscles: v.primaryMuscles,
    secondary_muscles: v.secondaryMuscles.filter((m) => !v.primaryMuscles.includes(m)),
    equipment: v.equipment,
    difficulty: v.difficulty,
    mechanic: v.mechanic,
    rep_range_min: v.repRangeMin,
    rep_range_max: v.repRangeMax,
    rest_seconds_min: v.restSecondsMin,
    rest_seconds_max: v.restSecondsMax,
    instructions: parseInstructions(v.instructions),
  };
}

export async function createCustomExerciseAction(input: CustomExerciseInput): Promise<ActionResult<{ slug: string }>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  const parsed = customExerciseSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);

  const base = slugify(parsed.data.name) || "exercise";
  const slug = `${base}-${crypto.randomUUID().slice(0, 6)}`;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("exercises")
    .insert({ ...toRow(parsed.data), slug, owner_id: user.id })
    .select("slug")
    .single();
  if (error) return fromDbError(error, "createCustomExercise");
  revalidatePath("/exercises", "layout");
  return ok({ slug: data.slug }, "Exercise created.");
}

export async function updateCustomExerciseAction(id: string, input: CustomExerciseInput): Promise<ActionResult<{ slug: string }>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(id).success) return fail("Invalid exercise.");
  const parsed = customExerciseSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("exercises")
    .update(toRow(parsed.data))
    .eq("id", id)
    .eq("owner_id", user.id)
    .select("slug")
    .maybeSingle();
  if (error) return fromDbError(error, "updateCustomExercise");
  if (!data) return fail("Only your own custom exercises can be edited.");
  revalidatePath("/exercises", "layout");
  revalidatePath("/routines", "layout");
  return ok({ slug: data.slug }, "Exercise updated.");
}

export async function deleteCustomExerciseAction(id: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(id).success) return fail("Invalid exercise.");
  const supabase = await createClient();
  const { data, error } = await supabase.from("exercises").delete().eq("id", id).eq("owner_id", user.id).select("id");
  if (error) return fromDbError(error, "deleteCustomExercise");
  if (!data?.length) return fail("Only your own custom exercises can be deleted.");
  revalidatePath("/exercises", "layout");
  revalidatePath("/routines", "layout");
  return ok(undefined, "Exercise deleted.");
}

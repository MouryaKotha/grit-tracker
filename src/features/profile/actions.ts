"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/session";
import { fail, fromDbError, fromZodError, ok, type ActionResult } from "@/lib/action-result";
import { profileSchema, type ProfileInput } from "./schema";
import { UNIT_SYSTEMS, type UnitSystem } from "@/lib/domain";
import { z } from "zod";

function isValidTimezone(tz: string | undefined): tz is string {
  if (!tz) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export async function saveProfileAction(
  input: ProfileInput,
  options: { completeOnboarding?: boolean } = {},
): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");

  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const v = parsed.data;

  const supabase = await createClient();

  const { data: existing } = await supabase
    .from("profiles")
    .select("weight_kg, onboarding_completed_at")
    .eq("id", user.id)
    .single();

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      display_name: v.displayName,
      age: v.age,
      height_cm: Math.round(v.heightCm * 10) / 10,
      weight_kg: Math.round(v.weightKg * 10) / 10,
      fitness_goal: v.fitnessGoal,
      experience_level: v.experienceLevel,
      training_style: v.trainingStyle,
      training_days_per_week: v.trainingDaysPerWeek,
      session_duration_minutes: v.sessionDurationMinutes,
      activity_level: v.activityLevel,
      equipment: v.equipment,
      target_muscles: v.targetMuscles,
      limitations: v.limitations || null,
      ...(options.completeOnboarding && !existing?.onboarding_completed_at
        ? { onboarding_completed_at: new Date().toISOString() }
        : {}),
    })
    .eq("id", user.id);
  if (profileError) return fromDbError(profileError, "saveProfile.profile");

  const { error: prefError } = await supabase
    .from("user_preferences")
    .update({ unit_system: v.unitSystem, ...(isValidTimezone(v.timezone) ? { timezone: v.timezone } : {}) })
    .eq("user_id", user.id);
  if (prefError) return fromDbError(prefError, "saveProfile.preferences");

  // Record bodyweight on first save, or whenever it changes, so trends have a starting point.
  const weight = Math.round(v.weightKg * 10) / 10;
  if (existing?.weight_kg == null || Number(existing.weight_kg) !== weight) {
    const today = new Date().toISOString().slice(0, 10);
    const { error: bwError } = await supabase
      .from("bodyweight_logs")
      .upsert({ owner_id: user.id, logged_on: today, weight_kg: weight }, { onConflict: "owner_id,logged_on" });
    if (bwError) return fromDbError(bwError, "saveProfile.bodyweight");
  }

  revalidatePath("/", "layout");
  return ok(undefined, "Profile saved.");
}

const prefsSchema = z.object({
  unitSystem: z.enum(UNIT_SYSTEMS),
  defaultRestSeconds: z.number().int().min(0).max(900),
  weekStartsOn: z.union([z.literal(1), z.literal(7)]),
});

export async function savePreferencesAction(input: {
  unitSystem: UnitSystem;
  defaultRestSeconds: number;
  weekStartsOn: 1 | 7;
}): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  const parsed = prefsSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const supabase = await createClient();
  const { error } = await supabase
    .from("user_preferences")
    .update({
      unit_system: parsed.data.unitSystem,
      default_rest_seconds: parsed.data.defaultRestSeconds,
      week_starts_on: parsed.data.weekStartsOn,
    })
    .eq("user_id", user.id);
  if (error) return fromDbError(error, "savePreferences");
  revalidatePath("/", "layout");
  return ok(undefined, "Preferences saved.");
}

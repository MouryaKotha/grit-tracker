"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/session";
import { fail, fromDbError, fromZodError, ok, type ActionResult } from "@/lib/action-result";
import { DIFFICULTIES, FITNESS_GOALS } from "@/lib/domain";

const uuid = z.uuid();

function revalidatePlans() {
  revalidatePath("/plans", "layout");
  revalidatePath("/dashboard");
  revalidatePath("/routines");
}

export async function adoptPlanAction(templateId: string, activate = true): Promise<ActionResult<never>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(templateId).success) return fail("Invalid plan.");
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("adopt_training_plan", { p_template_id: templateId, p_activate: activate });
  if (error) return fromDbError(error, "adoptPlan");
  revalidatePlans();
  redirect(`/plans/${data}?adopted=1`);
}

export async function setActivePlanAction(planId: string | null): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (planId && !uuid.safeParse(planId).success) return fail("Invalid plan.");
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_active_plan", { p_plan_id: planId as string });
  if (error) return fromDbError(error, "setActivePlan");
  revalidatePlans();
  return ok(undefined, planId ? "Plan is now active." : "Plan paused.");
}

const planDetailsSchema = z.object({
  name: z.string().trim().min(1, "Give the plan a name.").max(80),
  description: z.string().trim().max(1000).optional().default(""),
  level: z.enum(DIFFICULTIES),
  goal: z.enum(FITNESS_GOALS).nullable(),
});
export type PlanDetailsInput = z.input<typeof planDetailsSchema>;

export async function createPlanAction(input: PlanDetailsInput): Promise<ActionResult<never>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  const parsed = planDetailsSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("training_plans")
    .insert({
      owner_id: user.id,
      name: parsed.data.name,
      description: parsed.data.description || null,
      level: parsed.data.level,
      goal: parsed.data.goal,
    })
    .select("id")
    .single();
  if (error) return fromDbError(error, "createPlan");
  revalidatePlans();
  redirect(`/plans/${data.id}`);
}

export async function updatePlanDetailsAction(planId: string, input: PlanDetailsInput): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(planId).success) return fail("Invalid plan.");
  const parsed = planDetailsSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("training_plans")
    .update({ name: parsed.data.name, description: parsed.data.description || null, level: parsed.data.level, goal: parsed.data.goal })
    .eq("id", planId)
    .eq("owner_id", user.id)
    .select("id");
  if (error) return fromDbError(error, "updatePlanDetails");
  if (!data?.length) return fail("Plan not found.");
  revalidatePlans();
  return ok(undefined, "Plan saved.");
}

const scheduleSchema = z.array(z.object({ weekday: z.number().int().min(1).max(7), routineId: z.uuid().nullable() })).max(7);

/** Assign a routine (or rest) to a weekday. */
export async function assignPlanDayAction(planId: string, weekday: number, routineId: string | null): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(planId).success) return fail("Invalid plan.");
  const parsed = scheduleSchema.safeParse([{ weekday, routineId }]);
  if (!parsed.success) return fail("Invalid day.");
  const supabase = await createClient();
  const { data: plan } = await supabase.from("training_plans").select("id").eq("id", planId).eq("owner_id", user.id).maybeSingle();
  if (!plan) return fail("Plan not found.");
  if (routineId === null) {
    const { error } = await supabase.from("plan_days").delete().eq("plan_id", planId).eq("weekday", weekday);
    if (error) return fromDbError(error, "assignPlanDay.delete");
  } else {
    const { error } = await supabase
      .from("plan_days")
      .upsert({ plan_id: planId, weekday, routine_id: routineId }, { onConflict: "plan_id,weekday" });
    if (error) return fromDbError(error, "assignPlanDay.upsert");
  }
  revalidatePlans();
  return ok(undefined);
}

export async function duplicatePlanAction(planId: string): Promise<ActionResult<never>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(planId).success) return fail("Invalid plan.");
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("duplicate_plan", { p_plan_id: planId });
  if (error) return fromDbError(error, "duplicatePlan");
  revalidatePlans();
  redirect(`/plans/${data}`);
}

export async function deletePlanAction(planId: string, deleteRoutines: boolean): Promise<ActionResult<never>> {
  const user = await getCurrentUser();
  if (!user) return fail("Your session has expired. Sign in again.");
  if (!uuid.safeParse(planId).success) return fail("Invalid plan.");
  const supabase = await createClient();
  const { data: days } = await supabase.from("plan_days").select("routine_id").eq("plan_id", planId);
  const { data, error } = await supabase.from("training_plans").delete().eq("id", planId).eq("owner_id", user.id).select("id");
  if (error) return fromDbError(error, "deletePlan");
  if (!data?.length) return fail("Plan not found.");
  if (deleteRoutines && days?.length) {
    // Only delete routines that are not scheduled in any other plan.
    const ids = [...new Set(days.map((d) => d.routine_id))];
    const { data: stillUsed } = await supabase.from("plan_days").select("routine_id").in("routine_id", ids);
    const used = new Set((stillUsed ?? []).map((d) => d.routine_id));
    const orphaned = ids.filter((id) => !used.has(id));
    if (orphaned.length) await supabase.from("routines").delete().in("id", orphaned).eq("owner_id", user.id);
  }
  revalidatePlans();
  redirect("/plans");
}

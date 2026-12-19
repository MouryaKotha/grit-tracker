import "server-only";
import { createClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";

const PLAN_SELECT =
  "id, owner_id, slug, name, summary, description, level, goal, is_active, started_on, source_plan_id, created_at, plan_days(weekday, routine_id, routines(id, name, description, routine_exercises(sets, position, rep_min, rep_max, rest_seconds, exercises(name, slug))))";

export async function listTemplatePlans() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("training_plans").select(PLAN_SELECT).is("owner_id", null).order("created_at");
  if (error) {
    logger.error("listTemplatePlans failed", { error });
    throw new Error("Could not load plans.");
  }
  return data;
}

export async function listMyPlans(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("training_plans")
    .select(PLAN_SELECT)
    .eq("owner_id", userId)
    .order("is_active", { ascending: false })
    .order("updated_at", { ascending: false });
  if (error) {
    logger.error("listMyPlans failed", { error });
    throw new Error("Could not load plans.");
  }
  return data;
}

export type PlanWithDays = Awaited<ReturnType<typeof listTemplatePlans>>[number];

export async function getTemplateBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("training_plans").select(PLAN_SELECT).eq("slug", slug).is("owner_id", null).maybeSingle();
  if (error) {
    logger.error("getTemplateBySlug failed", { error });
    throw new Error("Could not load plan.");
  }
  return data;
}

export async function getMyPlan(id: string, userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("training_plans").select(PLAN_SELECT).eq("id", id).eq("owner_id", userId).maybeSingle();
  if (error) {
    if (error.code === "22P02") return null;
    logger.error("getMyPlan failed", { error });
    throw new Error("Could not load plan.");
  }
  return data;
}

export async function getActivePlan(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("training_plans").select(PLAN_SELECT).eq("owner_id", userId).eq("is_active", true).maybeSingle();
  if (error) logger.error("getActivePlan failed", { error });
  return data ?? null;
}

export function sortedDays(plan: PlanWithDays) {
  return [...plan.plan_days].sort((a, b) => a.weekday - b.weekday);
}

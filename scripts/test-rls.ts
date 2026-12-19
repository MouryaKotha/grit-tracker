/**
 * Database ownership and RLS checks against a running Supabase (local by default).
 * Creates two throwaway users and verifies neither can read or modify the other's data.
 *
 *   npm run db:test
 *
 * Needs NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY
 * (read from .env.local). Never point this at production.
 */
import { readFileSync, existsSync } from "node:fs";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

if (existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY!;
if (!url || !anon || !service) throw new Error("Missing Supabase env vars");
if (!/127\.0\.0\.1|localhost/.test(url) && process.env.ALLOW_REMOTE_RLS_TEST !== "1") {
  throw new Error("Refusing to run against a non-local Supabase. Set ALLOW_REMOTE_RLS_TEST=1 to override.");
}

const admin = createClient(url, service, { auth: { persistSession: false } });
let failures = 0;
let passes = 0;
function check(name: string, cond: boolean, detail?: unknown) {
  if (cond) {
    passes++;
    console.log(`  ok   ${name}`);
  } else {
    failures++;
    console.log(`  FAIL ${name}`, detail ?? "");
  }
}

async function makeUser(tag: string): Promise<{ id: string; client: SupabaseClient }> {
  const email = `rls-${tag}-${Date.now()}@example.test`;
  const password = "Passw0rd-rls-test";
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  const client = createClient(url, anon, { auth: { persistSession: false } });
  const { error: e2 } = await client.auth.signInWithPassword({ email, password });
  if (e2) throw e2;
  return { id: data.user.id, client };
}

async function main() {
  console.log("RLS and ownership checks");
  const a = await makeUser("a");
  const b = await makeUser("b");
  const anonClient = createClient(url, anon, { auth: { persistSession: false } });

  // Trigger created profile + preferences
  const { data: profA } = await a.client.from("profiles").select("id").eq("id", a.id).single();
  check("signup trigger creates profile", profA?.id === a.id);
  const { data: prefA } = await a.client.from("user_preferences").select("user_id").single();
  check("signup trigger creates preferences", prefA?.user_id === a.id);

  // Profiles isolation
  const { data: otherProfiles } = await a.client.from("profiles").select("id");
  check("user sees only own profile", otherProfiles?.length === 1 && otherProfiles[0].id === a.id, otherProfiles);
  const { data: upd } = await a.client.from("profiles").update({ display_name: "hacked" }).eq("id", b.id).select();
  check("cannot update another profile", (upd?.length ?? 0) === 0);
  const { error: badAge } = await a.client.from("profiles").update({ age: 5 }).eq("id", a.id);
  check("age check constraint enforced", badAge?.code === "23514", badAge);

  // Anonymous access
  const { data: anonEx, error: anonErr } = await anonClient.from("exercises").select("id").limit(1);
  check("anon cannot read exercises", !!anonErr || (anonEx?.length ?? 0) === 0, anonErr);

  // Library visible
  const { count } = await a.client.from("exercises").select("id", { count: "exact", head: true });
  check("built-in library visible", (count ?? 0) >= 60, count);
  const { data: libRow } = await a.client.from("exercises").select("id").is("owner_id", null).limit(1).single();
  const { data: libUpd } = await a.client.from("exercises").update({ name: "Hacked" }).eq("id", libRow!.id).select();
  check("cannot edit built-in exercise", (libUpd?.length ?? 0) === 0);

  // Custom exercise isolation
  const { data: custom, error: cErr } = await a.client
    .from("exercises")
    .insert({ slug: `custom-a-${Date.now()}`, owner_id: a.id, name: "A Private Move", primary_muscles: ["chest"], equipment: "band", mechanic: "isolation" })
    .select("id")
    .single();
  check("user can create custom exercise", !!custom && !cErr, cErr);
  const { data: bSees } = await b.client.from("exercises").select("id").eq("id", custom!.id);
  check("other user cannot see custom exercise", (bSees?.length ?? 0) === 0);
  const { error: spoof } = await b.client
    .from("exercises")
    .insert({ slug: `spoof-${Date.now()}`, owner_id: a.id, name: "Spoof", primary_muscles: ["chest"], equipment: "band", mechanic: "isolation" });
  check("cannot create exercise owned by someone else", spoof?.code === "42501", spoof);
  const { error: badMuscle } = await a.client
    .from("exercises")
    .insert({ slug: `bad-${Date.now()}`, owner_id: a.id, name: "Bad", primary_muscles: ["wings"], equipment: "band", mechanic: "isolation" });
  check("muscle vocabulary constraint enforced", badMuscle?.code === "23514", badMuscle);

  // Routines via RPC
  const { data: routineId, error: rErr } = await a.client.rpc("save_routine", {
    p_routine_id: null as unknown as string,
    p_name: "A Routine",
    p_description: "",
    p_exercises: [{ exercise_id: custom!.id, sets: 3, rep_min: 8, rep_max: 12, rest_seconds: 90 }],
  });
  check("save_routine creates routine", !!routineId && !rErr, rErr);
  const { data: bRoutine } = await b.client.from("routines").select("id").eq("id", routineId as string);
  check("other user cannot read routine", (bRoutine?.length ?? 0) === 0);
  const { error: bSave } = await b.client.rpc("save_routine", { p_routine_id: routineId as string, p_name: "Hijack", p_description: "", p_exercises: [] });
  check("other user cannot overwrite routine via RPC", !!bSave, bSave);
  const { error: bInsertRE } = await b.client
    .from("routine_exercises")
    .insert({ routine_id: routineId as string, exercise_id: libRow!.id, position: 5 });
  check("other user cannot add exercises to routine", bInsertRE?.code === "42501", bInsertRE);
  const { data: bRoutineB } = await b.client.rpc("save_routine", { p_routine_id: null as unknown as string, p_name: "B", p_description: "", p_exercises: [] });
  const { error: useOthersCustom } = await b.client
    .from("routine_exercises")
    .insert({ routine_id: bRoutineB as string, exercise_id: custom!.id, position: 0 });
  check("cannot use another user's custom exercise in own routine", useOthersCustom?.code === "42501", useOthersCustom);
  const { error: dupOther } = await b.client.rpc("duplicate_routine", { p_routine_id: routineId as string });
  check("cannot duplicate another user's routine", !!dupOther, dupOther);

  // Plans
  const { data: tpl } = await a.client.from("training_plans").select("id").eq("slug", "intermediate-ppl-6").single();
  const { data: planId, error: adoptErr } = await a.client.rpc("adopt_training_plan", { p_template_id: tpl!.id, p_activate: true });
  check("adopt_training_plan works", !!planId && !adoptErr, adoptErr);
  const { data: days } = await a.client.from("plan_days").select("weekday, routine_id, routines(owner_id)").eq("plan_id", planId as string);
  check("adopted plan has 6 days", days?.length === 6, days?.length);
  check("adopted routines owned by user", (days ?? []).every((d) => (d.routines as unknown as { owner_id: string } | null)?.owner_id === a.id));
  const distinct = new Set((days ?? []).map((d) => d.routine_id));
  check("adopted plan copies distinct routines", distinct.size === 6, distinct.size);
  const { data: bPlan } = await b.client.from("training_plans").select("id").eq("id", planId as string);
  check("other user cannot read plan", (bPlan?.length ?? 0) === 0);
  const { error: bDay } = await b.client.from("plan_days").insert({ plan_id: planId as string, weekday: 7, routine_id: bRoutineB as string });
  check("other user cannot schedule into plan", bDay?.code === "42501", bDay);
  const { error: aDayOthers } = await a.client.from("plan_days").insert({ plan_id: planId as string, weekday: 7, routine_id: bRoutineB as string });
  check("cannot schedule another user's routine", aDayOthers?.code === "42501", aDayOthers);
  const { error: tplEdit } = await a.client.from("training_plans").update({ name: "x" }).eq("id", tpl!.id).select();
  const { data: tplAfter } = await a.client.from("training_plans").select("name").eq("id", tpl!.id).single();
  check("templates are read-only", !tplEdit && tplAfter?.name !== "x");
  const { data: plan2 } = await a.client.rpc("adopt_training_plan", { p_template_id: tpl!.id, p_activate: true });
  const { data: actives } = await a.client.from("training_plans").select("id").eq("is_active", true);
  check("only one active plan", actives?.length === 1 && actives[0].id === plan2, actives);

  // Workouts
  const { data: sessionId, error: sErr } = await a.client.rpc("start_workout", { p_routine_id: routineId as string, p_plan_id: null as unknown as string });
  check("start_workout creates session", !!sessionId && !sErr, sErr);
  const { data: again } = await a.client.rpc("start_workout", { p_routine_id: null as unknown as string, p_plan_id: null as unknown as string });
  check("start_workout returns existing active session", again === sessionId);
  const { data: sets } = await a.client.from("workout_sets").select("id").eq("session_id", sessionId as string);
  check("planned sets created from routine", sets?.length === 3, sets?.length);
  const { data: bSets } = await b.client.from("workout_sets").select("id").eq("session_id", sessionId as string);
  check("other user cannot read sets", (bSets?.length ?? 0) === 0);
  const { data: bSetUpd } = await b.client.from("workout_sets").update({ reps: 99 }).eq("id", sets![0].id).select();
  check("other user cannot update sets", (bSetUpd?.length ?? 0) === 0);
  await a.client.from("workout_sets").update({ weight_kg: 60, reps: 10, completed: true, completed_at: new Date().toISOString() }).eq("id", sets![0].id);
  const { error: bFinish } = await b.client.rpc("finish_workout", { p_session_id: sessionId as string });
  check("other user cannot finish workout", !!bFinish);
  const { error: finErr } = await a.client.rpc("finish_workout", { p_session_id: sessionId as string });
  check("finish_workout works", !finErr, finErr);
  const { data: remaining } = await a.client.from("workout_sets").select("id").eq("session_id", sessionId as string);
  check("finish drops incomplete sets", remaining?.length === 1, remaining?.length);
  const { data: prs } = await a.client.rpc("personal_records", { p_limit: 5 });
  check("personal_records returns best set", prs?.length === 1 && Number(prs[0].best_weight_kg) === 60, prs);
  const { data: bPrs } = await b.client.rpc("personal_records", { p_limit: 5 });
  check("personal_records isolated per user", (bPrs?.length ?? 0) === 0);
  const { data: weekly } = await a.client.rpc("weekly_training_summary", { p_weeks: 4, p_tz: "UTC" });
  check("weekly summary includes this week", weekly?.at(-1)?.workouts === 1 && Number(weekly?.at(-1)?.volume_kg) === 600, weekly);

  // Bodyweight
  const { error: bwErr } = await a.client.from("bodyweight_logs").insert({ owner_id: a.id, weight_kg: 80 });
  check("can log bodyweight", !bwErr, bwErr);
  const { error: bwSpoof } = await b.client.from("bodyweight_logs").insert({ owner_id: a.id, weight_kg: 80 });
  check("cannot log bodyweight for someone else", bwSpoof?.code === "42501", bwSpoof);
  const { data: bBw } = await b.client.from("bodyweight_logs").select("id");
  check("bodyweight isolated", (bBw?.length ?? 0) === 0);

  // Favorites
  const { error: favErr } = await a.client.from("favorite_exercises").insert({ user_id: a.id, exercise_id: libRow!.id });
  check("can favorite library exercise", !favErr, favErr);
  const { error: favOther } = await b.client.from("favorite_exercises").insert({ user_id: b.id, exercise_id: custom!.id });
  check("cannot favorite invisible exercise", favOther?.code === "42501", favOther);

  // Cleanup: deleting users cascades all owned rows.
  await admin.auth.admin.deleteUser(a.id);
  await admin.auth.admin.deleteUser(b.id);
  const { count: leftover } = await admin.from("routines").select("id", { count: "exact", head: true }).in("owner_id", [a.id, b.id]);
  check("deleting a user cascades their data", leftover === 0, leftover);

  console.log(`\n${passes} passed, ${failures} failed`);
  process.exit(failures ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

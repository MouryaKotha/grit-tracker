/**
 * Generates supabase/migrations/20261219120100_seed_library.sql from the
 * TypeScript sources of truth. Run with: npm run db:seed-sql
 * (Node >= 22.18 strips TypeScript types natively.)
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { EXERCISE_LIBRARY } from "../src/features/exercises/data/library.ts";
import { TEMPLATE_PLANS, TEMPLATE_ROUTINES } from "../src/features/plans/data/templates.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "supabase/migrations/20261219120100_seed_library.sql");

const q = (v: string | null | undefined) => (v == null ? "null" : `'${v.replace(/'/g, "''")}'`);
const arr = (v: string[]) => (v.length ? `array[${v.map(q).join(",")}]::text[]` : "'{}'::text[]");

const lines: string[] = [];
lines.push("-- GENERATED FILE. Do not edit by hand. Run `npm run db:seed-sql` to regenerate.");
lines.push("-- Built-in exercise library, template routines and template training plans.");
lines.push("");

lines.push("insert into public.exercises (slug, name, description, instructions, tips, primary_muscles, secondary_muscles, equipment, difficulty, mechanic, rep_range_min, rep_range_max, rest_seconds_min, rest_seconds_max) values");
lines.push(
  EXERCISE_LIBRARY.map(
    (e) =>
      `  (${q(e.slug)}, ${q(e.name)}, ${q(e.description)}, ${arr(e.instructions)}, ${arr(e.tips)}, ${arr(e.primary)}, ${arr(e.secondary)}, ${q(e.equipment)}, ${q(e.difficulty)}, ${q(e.mechanic)}, ${e.reps[0]}, ${e.reps[1]}, ${e.rest[0]}, ${e.rest[1]})`,
  ).join(",\n") +
    "\non conflict (slug) do update set name = excluded.name, description = excluded.description, instructions = excluded.instructions, tips = excluded.tips, primary_muscles = excluded.primary_muscles, secondary_muscles = excluded.secondary_muscles, equipment = excluded.equipment, difficulty = excluded.difficulty, mechanic = excluded.mechanic, rep_range_min = excluded.rep_range_min, rep_range_max = excluded.rep_range_max, rest_seconds_min = excluded.rest_seconds_min, rest_seconds_max = excluded.rest_seconds_max;",
);
lines.push("");

for (const r of TEMPLATE_ROUTINES) {
  lines.push(`insert into public.routines (template_key, name, description) values (${q(r.key)}, ${q(r.name)}, ${q(r.description)}) on conflict (template_key) do update set name = excluded.name, description = excluded.description;`);
  lines.push(`delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = ${q(r.key)});`);
  lines.push("insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)");
  lines.push(`select (select id from public.routines where template_key = ${q(r.key)}), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values`);
  lines.push(
    r.exercises
      .map(([slug, sets, min, max, rest, notes], i) => `  (${q(slug)}, ${i}, ${sets}, ${min}, ${max}, ${rest}, ${q(notes ?? null)})`)
      .join(",\n"),
  );
  lines.push(") as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;");
  lines.push("");
}

for (const p of TEMPLATE_PLANS) {
  lines.push(`insert into public.training_plans (slug, name, summary, description, level, goal) values (${q(p.slug)}, ${q(p.name)}, ${q(p.summary)}, ${q(p.description)}, ${q(p.level)}, ${q(p.goal)}) on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;`);
  lines.push(`delete from public.plan_days where plan_id = (select id from public.training_plans where slug = ${q(p.slug)});`);
  lines.push("insert into public.plan_days (plan_id, weekday, routine_id)");
  lines.push(`select (select id from public.training_plans where slug = ${q(p.slug)}), v.weekday, r.id from (values`);
  lines.push(
    Object.entries(p.schedule)
      .map(([day, key]) => `  (${Number(day)}, ${q(key)})`)
      .join(",\n"),
  );
  lines.push(") as v(weekday, key) join public.routines r on r.template_key = v.key;");
  lines.push("");
}

writeFileSync(out, lines.join("\n") + "\n");
console.log(`Wrote ${out}`);
console.log(`${EXERCISE_LIBRARY.length} exercises, ${TEMPLATE_ROUTINES.length} routines, ${TEMPLATE_PLANS.length} plans`);

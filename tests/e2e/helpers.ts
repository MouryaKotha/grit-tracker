import { readFileSync, existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { expect, type Page } from "@playwright/test";

if (existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

export const PASSWORD = "Strong-pass-123";
const MAILPIT = process.env.MAILPIT_URL ?? "http://127.0.0.1:54324";

export const admin = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

export const uniqueEmail = (tag: string) => `e2e-${tag}-${Date.now()}-${Math.floor(Math.random() * 1e4)}@example.test`;

/** Create a confirmed user who has completed onboarding, for tests that start in the app. */
export async function createOnboardedUser(tag: string) {
  const email = uniqueEmail(tag);
  const a = admin();
  const { data, error } = await a.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true, user_metadata: { display_name: "Test Lifter" } });
  if (error) throw error;
  const { error: pErr } = await a
    .from("profiles")
    .update({
      age: 30,
      height_cm: 180,
      weight_kg: 82,
      fitness_goal: "build_muscle",
      experience_level: "intermediate",
      training_style: "hypertrophy",
      training_days_per_week: 6,
      session_duration_minutes: 60,
      activity_level: "moderately_active",
      equipment: ["full_gym"],
      target_muscles: [],
      onboarding_completed_at: new Date().toISOString(),
    })
    .eq("id", data.user.id);
  if (pErr) throw pErr;
  return { email, id: data.user.id };
}

export async function login(page: Page, email: string, password = PASSWORD) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/(dashboard|onboarding)/);
}

/** Poll Mailpit for the newest message to `to` and return the first link whose href contains `match`. */
export async function getEmailLink(to: string, match: string, timeoutMs = 15000): Promise<string> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const res = await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${to}"`)}`);
    const json = (await res.json()) as { messages: { ID: string; Subject: string }[] };
    for (const m of json.messages ?? []) {
      const msg = (await (await fetch(`${MAILPIT}/api/v1/message/${m.ID}`)).json()) as { HTML: string };
      const hrefs = [...msg.HTML.matchAll(/href="([^"]+)"/g)].map((x) => x[1].replace(/&amp;/g, "&"));
      const link = hrefs.find((h) => h.includes(match));
      if (link) return link;
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`No email with link containing ${match} for ${to}`);
}

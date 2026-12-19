import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile, UserPreferences } from "@/types/database";
import { logger } from "@/lib/logger";

/**
 * Data access layer for the current user. getUser() validates the JWT with
 * the Supabase Auth server, so the result can be trusted for authorization.
 * Memoised per request with React cache().
 */
export const getCurrentUser = cache(async () => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error && error.name !== "AuthSessionMissingError") {
    logger.warn("getUser failed", { code: error.code, status: error.status });
  }
  return data.user ?? null;
});

export async function requireUser(next?: string) {
  const user = await getCurrentUser();
  if (!user) redirect(next ? `/login?next=${encodeURIComponent(next)}` : "/login");
  return user;
}

export type Viewer = {
  id: string;
  email: string;
  profile: Profile;
  preferences: UserPreferences;
};

export const getViewer = cache(async (): Promise<Viewer | null> => {
  const user = await getCurrentUser();
  if (!user) return null;
  const supabase = await createClient();
  const [{ data: profile, error: pErr }, { data: preferences, error: prefErr }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase.from("user_preferences").select("*").eq("user_id", user.id).maybeSingle(),
  ]);
  if (pErr || prefErr) logger.error("Failed to load viewer", { error: pErr ?? prefErr });
  if (!profile || !preferences) {
    // The signup trigger creates both rows. If they are missing, something is badly wrong.
    logger.error("Profile or preferences missing for user", { userId: user.id });
    return null;
  }
  return { id: user.id, email: user.email ?? "", profile, preferences };
});

/** For pages inside the app shell: signed in and finished onboarding. */
export async function requireOnboardedViewer(): Promise<Viewer> {
  await requireUser();
  const viewer = await getViewer();
  if (!viewer) redirect("/login?error=profile");
  if (!viewer.profile.onboarding_completed_at) redirect("/onboarding");
  return viewer;
}

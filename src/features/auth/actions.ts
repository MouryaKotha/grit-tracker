"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getPublicEnv } from "@/lib/env";
import { fail, fromZodError, ok, type ActionResult } from "@/lib/action-result";
import { logger } from "@/lib/logger";
import { safeRedirectPath } from "@/lib/utils";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
  emailSchema,
  type ForgotPasswordInput,
  type LoginInput,
  type ResetPasswordInput,
  type SignupInput,
} from "./schemas";

async function siteUrl() {
  const env = getPublicEnv();
  const origin = (await headers()).get("origin");
  // Prefer the configured URL so auth emails always point at the canonical host.
  return env.NEXT_PUBLIC_SITE_URL || origin || "http://localhost:3000";
}

export async function signInAction(input: LoginInput): Promise<ActionResult<{ needsVerification?: boolean }>> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    if (error.code === "email_not_confirmed") {
      return { ok: false, error: "Confirm your email before signing in. Check your inbox for the link." };
    }
    if (error.code === "invalid_credentials") return fail("That email and password do not match.");
    if (error.status === 429) return fail("Too many attempts. Wait a minute and try again.");
    logger.warn("Sign in failed", { code: error.code, status: error.status });
    return fail("Could not sign you in. Please try again.");
  }

  redirect(safeRedirectPath(parsed.data.next));
}

export async function signUpAction(input: SignupInput): Promise<ActionResult<{ email: string }>> {
  const parsed = signupSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);

  const supabase = await createClient();
  const base = await siteUrl();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { display_name: parsed.data.displayName },
      emailRedirectTo: `${base}/auth/confirm?next=/onboarding`,
    },
  });

  if (error) {
    if (error.code === "user_already_exists") return fail("An account with that email already exists. Try signing in.");
    if (error.code === "weak_password") return fail("Choose a stronger password.");
    if (error.status === 429) return fail("Too many attempts. Wait a minute and try again.");
    logger.warn("Sign up failed", { code: error.code, status: error.status });
    return fail("Could not create your account. Please try again.");
  }

  // Email confirmation disabled: a session exists, go straight to onboarding.
  if (data.session) redirect("/onboarding");

  // Supabase returns a user with no identities when the email is already registered.
  if (data.user && data.user.identities?.length === 0) {
    return fail("An account with that email already exists. Try signing in.");
  }

  redirect(`/verify-email?email=${encodeURIComponent(parsed.data.email)}`);
}

export async function resendVerificationAction(email: string): Promise<ActionResult> {
  const parsed = emailSchema.safeParse(email);
  if (!parsed.success) return fail("Enter a valid email address.");
  const supabase = await createClient();
  const base = await siteUrl();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email: parsed.data,
    options: { emailRedirectTo: `${base}/auth/confirm?next=/onboarding` },
  });
  if (error) {
    if (error.status === 429) return fail("Please wait a moment before requesting another email.");
    logger.warn("Resend verification failed", { code: error.code });
    return fail("Could not resend the email. Please try again.");
  }
  return ok(undefined, "Verification email sent.");
}

export async function requestPasswordResetAction(input: ForgotPasswordInput): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const supabase = await createClient();
  const base = await siteUrl();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${base}/auth/confirm?next=/reset-password`,
  });
  if (error && error.status === 429) return fail("Please wait a moment before requesting another email.");
  if (error) logger.warn("Password reset request failed", { code: error.code });
  // Same response whether or not the account exists, to avoid leaking which emails are registered.
  return ok(undefined, "If an account exists for that email, a reset link is on its way.");
}

export async function updatePasswordAction(input: ResetPasswordInput): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return fail("Your reset link has expired. Request a new one.");
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    if (error.code === "same_password") return fail("Choose a password you have not used for this account.");
    logger.warn("Password update failed", { code: error.code });
    return fail("Could not update your password. Please try again.");
  }
  redirect("/dashboard?password=updated");
}

export async function signInWithGoogleAction(next?: string): Promise<ActionResult> {
  if (!getPublicEnv().NEXT_PUBLIC_GOOGLE_AUTH_ENABLED) return fail("Google sign in is not enabled.");
  const supabase = await createClient();
  const base = await siteUrl();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${base}/auth/callback?next=${encodeURIComponent(safeRedirectPath(next))}` },
  });
  if (error || !data.url) {
    logger.warn("Google OAuth start failed", { code: error?.code });
    return fail("Could not start Google sign in.");
  }
  redirect(data.url);
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login?signed_out=1");
}

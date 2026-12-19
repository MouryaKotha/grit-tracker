import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { SignupForm } from "@/features/auth/components/signup-form";
import { GoogleButton } from "@/features/auth/components/google-button";
import { getPublicEnv } from "@/lib/env";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  const google = getPublicEnv().NEXT_PUBLIC_GOOGLE_AUTH_ENABLED;
  return (
    <AuthShell
      eyebrow="Get started"
      title="Create account"
      description="Two minutes of setup, then your first plan is ready."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-chalk underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      {google && <GoogleButton next="/onboarding" />}
      <SignupForm />
    </AuthShell>
  );
}

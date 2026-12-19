import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { LoginForm } from "@/features/auth/components/login-form";
import { GoogleButton } from "@/features/auth/components/google-button";
import { FormNotice } from "@/components/ui/field";
import { getPublicEnv } from "@/lib/env";
import { safeRedirectPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const next = safeRedirectPath(typeof sp.next === "string" ? sp.next : undefined);
  const google = getPublicEnv().NEXT_PUBLIC_GOOGLE_AUTH_ENABLED;
  const notice =
    sp.signed_out === "1" ? "You have been signed out." : sp.error === "profile" ? "We could not load your profile. Sign in again." : null;

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in"
      description="Pick up where you left off."
      footer={
        <>
          New to GRIT?{" "}
          <Link href="/signup" className="font-medium text-chalk underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      {notice && (
        <div className="mb-5">
          <FormNotice message={notice} />
        </div>
      )}
      {google && <GoogleButton next={next} />}
      <LoginForm next={next} />
    </AuthShell>
  );
}

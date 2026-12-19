import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Link problem" };

const COPY: Record<string, { title: string; body: string; href: string; cta: string }> = {
  verify: {
    title: "Link expired",
    body: "That verification link is invalid or has already been used. Sign in to request a new one, or sign in directly if you already confirmed.",
    href: "/login",
    cta: "Go to sign in",
  },
  reset: {
    title: "Link expired",
    body: "That password reset link is invalid or has already been used. Request a new one.",
    href: "/forgot-password",
    cta: "Request a new link",
  },
  oauth: {
    title: "Sign in failed",
    body: "We could not complete sign in with Google. Try again, or use your email and password.",
    href: "/login",
    cta: "Back to sign in",
  },
};

export default async function AuthErrorPage({ searchParams }: PageProps<"/auth/error">) {
  const sp = await searchParams;
  const copy = COPY[typeof sp.reason === "string" ? sp.reason : "verify"] ?? COPY.verify;
  return (
    <AuthShell eyebrow="Authentication" title={copy.title} description={copy.body}>
      <Link href={copy.href} className={buttonVariants({ className: "w-full", size: "lg" })}>
        {copy.cta}
      </Link>
    </AuthShell>
  );
}

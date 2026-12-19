import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { ResendVerification } from "@/features/auth/components/resend-verification";

export const metadata: Metadata = { title: "Verify your email" };

export default async function VerifyEmailPage({ searchParams }: PageProps<"/verify-email">) {
  const sp = await searchParams;
  const email = typeof sp.email === "string" ? sp.email : "";
  return (
    <AuthShell
      eyebrow="One more step"
      title="Check your inbox"
      description={
        <>
          We sent a confirmation link to <span className="font-medium text-chalk">{email || "your email"}</span>. Open it on any
          device to activate your account.
        </>
      }
      footer={
        <Link href="/login" className="font-medium text-chalk underline-offset-4 hover:underline">
          Back to sign in
        </Link>
      }
    >
      <div className="mb-6 flex items-center gap-3 rounded-md border border-line bg-ink-1 p-4 text-sm text-steel">
        <MailCheck className="size-5 shrink-0 text-chalk" aria-hidden />
        The email can take a minute to arrive. Check your spam folder if you do not see it.
      </div>
      <ResendVerification email={email} />
    </AuthShell>
  );
}

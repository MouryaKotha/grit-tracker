import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";
import { getCurrentUser } from "@/lib/auth/session";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function ResetPasswordPage() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <AuthShell
        eyebrow="Account recovery"
        title="Link expired"
        description="This reset link is no longer valid. Links expire after an hour and can only be used once."
      >
        <Link href="/forgot-password" className={buttonVariants({ className: "w-full", size: "lg" })}>
          Request a new link
        </Link>
      </AuthShell>
    );
  }
  return (
    <AuthShell eyebrow="Account recovery" title="New password" description={`Choose a new password for ${user.email}.`}>
      <ResetPasswordForm />
    </AuthShell>
  );
}

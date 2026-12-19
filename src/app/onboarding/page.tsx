import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { getViewer, requireUser } from "@/lib/auth/session";
import { OnboardingWizard } from "@/features/onboarding/components/onboarding-wizard";
import { profileToInput } from "@/features/profile/mappers";
import { SignOutButton } from "@/components/layout/sign-out-button";

export const metadata: Metadata = { title: "Set up your training" };

export default async function OnboardingPage() {
  await requireUser("/onboarding");
  const viewer = await getViewer();
  if (!viewer) redirect("/login?error=profile");
  if (viewer.profile.onboarding_completed_at) redirect("/dashboard");

  return (
    <div className="min-h-dvh">
      <header className="flex items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" aria-label="GRIT home">
          <Logo />
        </Link>
        <SignOutButton variant="ghost" />
      </header>
      <main id="main" className="px-5 pb-16 pt-6 sm:px-8 sm:pt-12">
        <OnboardingWizard defaults={profileToInput(viewer.profile, viewer.preferences)} />
      </main>
    </div>
  );
}

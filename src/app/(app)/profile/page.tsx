import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { requireOnboardedViewer } from "@/lib/auth/session";
import { profileToInput } from "@/features/profile/mappers";
import { ProfileEditForm } from "@/features/profile/components/profile-edit-form";
import { PreferencesForm } from "@/features/profile/components/preferences-form";
import type { UnitSystem } from "@/lib/domain";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const viewer = await requireOnboardedViewer();
  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Profile"
        description={<>Signed in as <span className="text-chalk">{viewer.email}</span>. Changing your answers updates your plan recommendation.</>}
        actions={<SignOutButton />}
      />
      <section className="mb-12 rounded-lg border border-line bg-ink-1 p-5">
        <h2 className="mb-4 text-lg font-semibold">Preferences</h2>
        <PreferencesForm
          initial={{
            unitSystem: viewer.preferences.unit_system as UnitSystem,
            defaultRestSeconds: viewer.preferences.default_rest_seconds,
            weekStartsOn: viewer.preferences.week_starts_on as 1 | 7,
          }}
        />
      </section>
      <ProfileEditForm key={viewer.preferences.unit_system} defaults={profileToInput(viewer.profile, viewer.preferences)} />
    </>
  );
}

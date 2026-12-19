import { requireOnboardedViewer } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { SideNav, BottomNav, MobileHeader } from "@/components/layout/app-nav";
import { ActiveWorkoutBanner } from "@/components/layout/active-workout-banner";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireOnboardedViewer();
  const supabase = await createClient();
  const { data: active } = await supabase
    .from("workout_sessions")
    .select("id, name")
    .is("completed_at", null)
    .maybeSingle();

  return (
    <div className="flex min-h-dvh">
      <SideNav displayName={viewer.profile.display_name ?? viewer.email} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader />
        {active && <ActiveWorkoutBanner id={active.id} name={active.name} />}
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 pb-28 pt-8 sm:px-8 lg:px-10 lg:pb-16 lg:pt-12">
          {children}
        </main>
      </div>
      <BottomNav />
    </div>
  );
}

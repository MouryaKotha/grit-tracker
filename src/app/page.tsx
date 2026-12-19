import { SiteNav } from "@/features/landing/components/site-nav";
import { HeroStory } from "@/features/landing/components/hero-story";
import { AnalyticsPreview, ExercisePreview, FeatureGrid, FinalCta, SiteFooter, TrackingPreview } from "@/features/landing/components/sections";
import { getCurrentUser } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";

export default async function LandingPage() {
  const signedIn = isSupabaseConfigured() ? Boolean(await getCurrentUser()) : false;
  return (
    <>
      <SiteNav signedIn={signedIn} />
      <main id="main">
        <HeroStory />
        <FeatureGrid />
        <TrackingPreview />
        <AnalyticsPreview />
        <ExercisePreview />
        <FinalCta signedIn={signedIn} />
      </main>
      <SiteFooter />
    </>
  );
}

import type { Profile, UserPreferences } from "@/types/database";
import type { ProfileInput } from "./schema";

/** Turn database rows into form defaults. Unanswered fields stay undefined. */
export function profileToInput(profile: Profile, prefs: UserPreferences): Partial<ProfileInput> {
  const u = <T,>(v: T | null) => (v == null ? undefined : v);
  return {
    displayName: profile.display_name ?? "",
    unitSystem: (prefs.unit_system as ProfileInput["unitSystem"]) ?? "metric",
    age: u(profile.age),
    heightCm: profile.height_cm == null ? undefined : Number(profile.height_cm),
    weightKg: profile.weight_kg == null ? undefined : Number(profile.weight_kg),
    fitnessGoal: u(profile.fitness_goal) as ProfileInput["fitnessGoal"] | undefined,
    experienceLevel: u(profile.experience_level) as ProfileInput["experienceLevel"] | undefined,
    trainingStyle: u(profile.training_style) as ProfileInput["trainingStyle"] | undefined,
    trainingDaysPerWeek: u(profile.training_days_per_week),
    sessionDurationMinutes: u(profile.session_duration_minutes),
    activityLevel: u(profile.activity_level) as ProfileInput["activityLevel"] | undefined,
    equipment: (profile.equipment ?? []) as ProfileInput["equipment"],
    targetMuscles: (profile.target_muscles ?? []) as ProfileInput["targetMuscles"],
    limitations: profile.limitations ?? "",
  };
}

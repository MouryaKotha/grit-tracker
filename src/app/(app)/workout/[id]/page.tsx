import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireOnboardedViewer } from "@/lib/auth/session";
import { getPreviousPerformance, getWorkout } from "@/features/workouts/queries";
import { listExerciseOptions } from "@/features/exercises/queries";
import { WorkoutLogger } from "@/features/workouts/components/workout-logger";
import { WorkoutSummary } from "@/features/workouts/components/workout-summary";
import type { UnitSystem } from "@/lib/domain";

export const metadata: Metadata = { title: "Workout" };

export default async function WorkoutPage({ params }: PageProps<"/workout/[id]">) {
  const { id } = await params;
  const viewer = await requireOnboardedViewer();
  const workout = await getWorkout(id);
  if (!workout) notFound();
  const unit = viewer.preferences.unit_system as UnitSystem;

  if (workout.completed_at) {
    return <WorkoutSummary workout={workout} unit={unit} />;
  }

  const exerciseIds = [...new Set(workout.workout_sets.map((s) => s.exercise_id).filter(Boolean) as string[])];
  const [previous, options] = await Promise.all([getPreviousPerformance(exerciseIds, workout.id), listExerciseOptions()]);

  return (
    <>
      <Link href="/dashboard" className="mb-5 inline-flex items-center gap-1.5 text-sm text-steel hover:text-chalk">
        <ArrowLeft className="size-4" /> Dashboard
      </Link>
      <p className="eyebrow mb-2 text-signal">Live workout</p>
      <h1 className="display mb-6 text-[clamp(2.25rem,6vw,3.5rem)]">{workout.name}</h1>
      <WorkoutLogger workout={workout} unit={unit} previous={previous} options={options} />
    </>
  );
}

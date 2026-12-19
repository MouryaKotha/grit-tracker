import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { RoutineBuilder } from "@/features/routines/components/routine-builder";
import { StartWorkoutButton } from "@/features/workouts/components/start-workout-button";
import { listExerciseOptions } from "@/features/exercises/queries";
import { getRoutine } from "@/features/routines/queries";
import { requireOnboardedViewer } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Edit routine" };

export default async function EditRoutinePage({ params }: PageProps<"/routines/[id]">) {
  const { id } = await params;
  const [viewer, routine, options] = await Promise.all([requireOnboardedViewer(), getRoutine(id), listExerciseOptions()]);
  if (!routine || routine.owner_id !== viewer.id) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Edit routine"
        title={routine.name}
        actions={<StartWorkoutButton routineId={routine.id} label="Start this workout" />}
      />
      <RoutineBuilder
        key={routine.id}
        routineId={routine.id}
        options={options}
        defaultRestSeconds={viewer.preferences.default_rest_seconds}
        defaults={{
          name: routine.name,
          description: routine.description ?? "",
          exercises: routine.routine_exercises.map((e) => ({
            exerciseId: e.exercise_id,
            sets: e.sets,
            repMin: e.rep_min,
            repMax: e.rep_max,
            restSeconds: e.rest_seconds,
            notes: e.notes ?? "",
          })),
        }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { RoutineBuilder } from "@/features/routines/components/routine-builder";
import { listExerciseOptions } from "@/features/exercises/queries";
import { requireOnboardedViewer } from "@/lib/auth/session";

export const metadata: Metadata = { title: "New routine" };

export default async function NewRoutinePage() {
  const [viewer, options] = await Promise.all([requireOnboardedViewer(), listExerciseOptions()]);
  return (
    <>
      <PageHeader eyebrow="Routines" title="New routine" />
      <RoutineBuilder
        routineId={null}
        defaults={{ name: "", description: "", exercises: [] }}
        options={options}
        defaultRestSeconds={viewer.preferences.default_rest_seconds}
      />
    </>
  );
}

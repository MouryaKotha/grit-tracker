import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CustomExerciseForm } from "@/features/exercises/components/custom-exercise-form";

export const metadata: Metadata = { title: "New custom exercise" };

export default function NewExercisePage() {
  return (
    <>
      <PageHeader eyebrow="Library" title="New exercise" description="Add a movement that is not in the library. Only you can see it." />
      <CustomExerciseForm />
    </>
  );
}

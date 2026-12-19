import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { CustomExerciseForm } from "@/features/exercises/components/custom-exercise-form";
import { getExerciseBySlug } from "@/features/exercises/queries";
import type { CustomExerciseInput } from "@/features/exercises/schema";

export const metadata: Metadata = { title: "Edit exercise" };

export default async function EditExercisePage({ params }: PageProps<"/exercises/[slug]/edit">) {
  const { slug } = await params;
  const exercise = await getExerciseBySlug(slug);
  if (!exercise || !exercise.is_custom) notFound();

  const defaults: Partial<CustomExerciseInput> = {
    name: exercise.name,
    description: exercise.description ?? "",
    primaryMuscles: exercise.primary_muscles as CustomExerciseInput["primaryMuscles"],
    secondaryMuscles: exercise.secondary_muscles as CustomExerciseInput["secondaryMuscles"],
    equipment: exercise.equipment as CustomExerciseInput["equipment"],
    difficulty: exercise.difficulty as CustomExerciseInput["difficulty"],
    mechanic: exercise.mechanic as CustomExerciseInput["mechanic"],
    repRangeMin: exercise.rep_range_min,
    repRangeMax: exercise.rep_range_max,
    restSecondsMin: exercise.rest_seconds_min,
    restSecondsMax: exercise.rest_seconds_max,
    instructions: exercise.instructions.join("\n"),
  };

  return (
    <>
      <PageHeader eyebrow="Library" title="Edit exercise" />
      <CustomExerciseForm exerciseId={exercise.id} defaults={defaults} />
    </>
  );
}

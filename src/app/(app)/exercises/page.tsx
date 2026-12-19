import type { Metadata } from "next";
import Link from "next/link";
import { Plus, SearchX } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { parseExerciseFilters } from "@/features/exercises/filters";
import { listExercises } from "@/features/exercises/queries";
import { ExerciseFiltersBar } from "@/features/exercises/components/exercise-filters";
import { ExerciseCard } from "@/features/exercises/components/exercise-card";

export const metadata: Metadata = { title: "Exercise library" };

export default async function ExercisesPage({ searchParams }: PageProps<"/exercises">) {
  const filters = parseExerciseFilters(await searchParams);
  const exercises = await listExercises(filters);

  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="Exercises"
        description="Technique, target muscles and sensible rep and rest ranges for every movement in your plans."
        actions={
          <Link href="/exercises/new" className={buttonVariants({ variant: "outline" })}>
            <Plus /> Custom exercise
          </Link>
        }
      />
      <ExerciseFiltersBar filters={filters} total={exercises.length} />
      {exercises.length === 0 ? (
        <EmptyState
          className="mt-6"
          icon={SearchX}
          title="No exercises match"
          description={filters.favorites ? "Tap the star on any exercise to add it to your favorites." : "Try removing a filter or searching for a different name."}
        />
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {exercises.map((e) => (
            <ExerciseCard key={e.id} exercise={e} />
          ))}
        </ul>
      )}
    </>
  );
}

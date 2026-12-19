import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil, Timer, Repeat, Gauge, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getExerciseBySlug, getExerciseHistory, getRelatedExercises } from "@/features/exercises/queries";
import { FavoriteButton } from "@/features/exercises/components/favorite-button";
import { DeleteExerciseButton } from "@/features/exercises/components/delete-exercise-button";
import { MuscleMap } from "@/features/exercises/components/muscle-map";
import { getViewer } from "@/lib/auth/session";
import {
  DIFFICULTY_LABELS,
  EQUIPMENT_LABELS,
  MECHANIC_LABELS,
  MUSCLE_LABELS,
  type Difficulty,
  type Equipment,
  type Mechanic,
  type MuscleGroup,
  type UnitSystem,
} from "@/lib/domain";
import { formatRange, formatRest } from "@/lib/utils";
import { estimateOneRepMax, formatWeight } from "@/lib/units";

export async function generateMetadata({ params }: PageProps<"/exercises/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const exercise = await getExerciseBySlug(slug);
  return { title: exercise?.name ?? "Exercise" };
}

export default async function ExerciseDetailPage({ params }: PageProps<"/exercises/[slug]">) {
  const { slug } = await params;
  const exercise = await getExerciseBySlug(slug);
  if (!exercise) notFound();

  const [history, related, viewer] = await Promise.all([
    getExerciseHistory(exercise.id),
    getRelatedExercises(exercise),
    getViewer(),
  ]);
  const unit = (viewer?.preferences.unit_system ?? "metric") as UnitSystem;
  const best = history.reduce<{ weight: number; reps: number; e1rm: number } | null>((acc, s) => {
    const w = Number(s.weight_kg ?? 0);
    const r = s.reps ?? 0;
    const e = estimateOneRepMax(w, r);
    return !acc || e > acc.e1rm ? { weight: w, reps: r, e1rm: e } : acc;
  }, null);

  const stats = [
    { icon: Repeat, label: "Recommended reps", value: formatRange(exercise.rep_range_min, exercise.rep_range_max) },
    { icon: Timer, label: "Rest between sets", value: `${formatRest(exercise.rest_seconds_min)} to ${formatRest(exercise.rest_seconds_max)}` },
    { icon: Layers, label: "Category", value: MECHANIC_LABELS[exercise.mechanic as Mechanic] },
    { icon: Gauge, label: "Difficulty", value: DIFFICULTY_LABELS[exercise.difficulty as Difficulty] },
  ];

  return (
    <article>
      <Link href="/exercises" className="mb-6 inline-flex items-center gap-1.5 text-sm text-steel hover:text-chalk">
        <ArrowLeft className="size-4" /> All exercises
      </Link>

      <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            <Badge>{EQUIPMENT_LABELS[exercise.equipment as Equipment]}</Badge>
            {exercise.is_custom && <Badge variant="solid">Custom</Badge>}
          </div>
          <h1 className="display text-[clamp(2.5rem,7vw,4.5rem)]">{exercise.name}</h1>
          {exercise.description && <p className="mt-3 max-w-2xl text-[15px] text-steel">{exercise.description}</p>}
        </div>
        <div className="flex gap-2">
          <FavoriteButton exerciseId={exercise.id} initial={exercise.is_favorite} name={exercise.name} withLabel />
          {exercise.is_custom && (
            <>
              <Link href={`/exercises/${exercise.slug}/edit`} className={buttonVariants({ variant: "outline" })}>
                <Pencil /> Edit
              </Link>
              <DeleteExerciseButton id={exercise.id} name={exercise.name} />
            </>
          )}
        </div>
      </header>

      <dl className="mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-ink-1 p-4 sm:p-5">
            <dt className="mb-2 flex items-center gap-2 text-xs text-steel">
              <Icon className="size-3.5" aria-hidden /> {label}
            </dt>
            <dd className="tabular text-lg font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <section aria-labelledby="how-heading">
            <h2 id="how-heading" className="eyebrow mb-4">How to perform it</h2>
            {exercise.instructions.length ? (
              <ol className="space-y-4">
                {exercise.instructions.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="display flex size-9 shrink-0 items-center justify-center rounded-md border border-line-strong text-lg tabular">
                      {i + 1}
                    </span>
                    <p className="pt-1.5 text-[15px] leading-relaxed text-chalk-dim">{step}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-steel">No instructions added yet.</p>
            )}
          </section>

          {exercise.tips.length > 0 && (
            <section aria-labelledby="tips-heading">
              <h2 id="tips-heading" className="eyebrow mb-4">Coaching notes</h2>
              <ul className="space-y-2">
                {exercise.tips.map((t, i) => (
                  <li key={i} className="border-l-2 border-chalk pl-4 text-[15px] text-chalk-dim">{t}</li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="history-heading">
            <h2 id="history-heading" className="eyebrow mb-4">Your history</h2>
            {best ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Stat label="Best set" value={`${formatWeight(best.weight, unit)} × ${best.reps}`} />
                <Stat label="Estimated 1RM" value={formatWeight(best.e1rm, unit)} />
                <Stat label="Sets logged" value={String(history.length)} />
              </div>
            ) : (
              <p className="text-sm text-steel">You have not logged this exercise yet. Your best sets will show here.</p>
            )}
          </section>
        </div>

        <aside className="space-y-8">
          <section aria-labelledby="muscles-heading" className="rounded-lg border border-line bg-ink-1 p-5">
            <h2 id="muscles-heading" className="eyebrow mb-5">Muscles worked</h2>
            <MuscleMap primary={exercise.primary_muscles} secondary={exercise.secondary_muscles} />
            <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
              <div>
                <dt className="mb-1 text-steel">Primary</dt>
                <dd className="font-medium">{exercise.primary_muscles.map((m) => MUSCLE_LABELS[m as MuscleGroup]).join(", ")}</dd>
              </div>
              {exercise.secondary_muscles.length > 0 && (
                <div>
                  <dt className="mb-1 text-steel">Secondary</dt>
                  <dd className="text-chalk-dim">{exercise.secondary_muscles.map((m) => MUSCLE_LABELS[m as MuscleGroup]).join(", ")}</dd>
                </div>
              )}
              <div>
                <dt className="mb-1 text-steel">Equipment</dt>
                <dd className="text-chalk-dim">{EQUIPMENT_LABELS[exercise.equipment as Equipment]}</dd>
              </div>
            </dl>
          </section>

          {related.length > 0 && (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className="eyebrow mb-3">Similar exercises</h2>
              <ul className="divide-y divide-line rounded-lg border border-line">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link href={`/exercises/${r.slug}`} className="flex items-center justify-between px-4 py-3 text-sm hover:bg-ink-1">
                      <span className="font-medium">{r.name}</span>
                      <span className="text-xs text-steel">{EQUIPMENT_LABELS[r.equipment as Equipment]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-ink-1 p-4">
      <p className="mb-1 text-xs text-steel">{label}</p>
      <p className="tabular text-lg font-semibold">{value}</p>
    </div>
  );
}

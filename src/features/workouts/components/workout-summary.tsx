import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { UnitSystem } from "@/lib/domain";
import { formatWeight } from "@/lib/units";
import { formatDuration } from "@/lib/utils";
import type { WorkoutDetail } from "../queries";

export function WorkoutSummary({ workout, unit }: { workout: WorkoutDetail; unit: UnitSystem }) {
  const sets = workout.workout_sets.filter((s) => s.completed).sort((a, b) => a.exercise_position - b.exercise_position || a.set_number - b.set_number);
  const volume = sets.reduce((v, s) => v + Number(s.weight_kg ?? 0) * (s.reps ?? 0), 0);
  const groups = new Map<number, typeof sets>();
  for (const s of sets) groups.set(s.exercise_position, [...(groups.get(s.exercise_position) ?? []), s]);
  const duration = new Date(workout.completed_at!).getTime() - new Date(workout.started_at).getTime();

  return (
    <article>
      <Link href="/dashboard" className="mb-5 inline-flex items-center gap-1.5 text-sm text-steel hover:text-chalk">
        <ArrowLeft className="size-4" /> Dashboard
      </Link>
      <p className="eyebrow mb-2">
        {new Date(workout.started_at).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
      </p>
      <h1 className="display mb-8 text-[clamp(2.25rem,6vw,3.5rem)]">{workout.name}</h1>
      <dl className="mb-8 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
        {[
          ["Duration", formatDuration(duration)],
          ["Sets", String(sets.length)],
          ["Volume", formatWeight(volume, unit, 0)],
        ].map(([k, v]) => (
          <div key={k} className="bg-ink-1 p-4">
            <dt className="eyebrow mb-1">{k}</dt>
            <dd className="tabular text-xl font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <ul className="space-y-3">
        {[...groups.values()].map((g) => (
          <li key={g[0].exercise_position} className="rounded-lg border border-line bg-ink-1 p-4">
            <p className="mb-2 font-semibold">{g[0].exercise_name}</p>
            <ol className="flex flex-wrap gap-2 text-sm tabular text-chalk-dim">
              {g.map((s) => (
                <li key={s.id} className="rounded-sm bg-ink-3 px-2 py-1">
                  {formatWeight(Number(s.weight_kg ?? 0), unit)} × {s.reps}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </article>
  );
}

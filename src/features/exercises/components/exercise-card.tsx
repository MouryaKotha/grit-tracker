import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { EQUIPMENT_LABELS, MUSCLE_LABELS, type Equipment, type MuscleGroup } from "@/lib/domain";
import { formatRange } from "@/lib/utils";
import type { ExerciseListItem } from "../queries";
import { FavoriteButton } from "./favorite-button";

export function ExerciseCard({ exercise }: { exercise: ExerciseListItem }) {
  return (
    <li className="group relative flex flex-col rounded-lg border border-line bg-ink-1 p-4 transition-colors hover:border-line-strong hover:bg-ink-2">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <Badge>{EQUIPMENT_LABELS[exercise.equipment as Equipment]}</Badge>
          <Badge variant="outline">{exercise.mechanic}</Badge>
          {exercise.is_custom && <Badge variant="solid">Custom</Badge>}
        </div>
        <FavoriteButton exerciseId={exercise.id} initial={exercise.is_favorite} name={exercise.name} className="-mr-2 -mt-2 relative z-10" />
      </div>
      <h3 className="mb-1 text-[15px] font-semibold leading-snug">
        <Link href={`/exercises/${exercise.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {exercise.name}
        </Link>
      </h3>
      <p className="mb-4 text-sm text-steel">
        {exercise.primary_muscles.map((m) => MUSCLE_LABELS[m as MuscleGroup]).join(", ")}
      </p>
      <dl className="mt-auto grid grid-cols-2 gap-2 border-t border-line pt-3 text-xs">
        <div>
          <dt className="text-steel-dim">Reps</dt>
          <dd className="tabular font-medium text-chalk-dim">{formatRange(exercise.rep_range_min, exercise.rep_range_max)}</dd>
        </div>
        <div>
          <dt className="text-steel-dim">Rest</dt>
          <dd className="tabular font-medium text-chalk-dim">
            {formatRange(Math.round(exercise.rest_seconds_min / 60 * 10) / 10, Math.round(exercise.rest_seconds_max / 60 * 10) / 10, "min")}
          </dd>
        </div>
      </dl>
    </li>
  );
}

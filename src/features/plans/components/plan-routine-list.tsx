import { WEEKDAY_LABELS, type Weekday } from "@/lib/domain";
import { formatRange } from "@/lib/utils";
import type { PlanWithDays } from "../queries";

/** Read-only day-by-day breakdown of a plan. */
export function PlanRoutineList({ plan }: { plan: PlanWithDays }) {
  const days = [...plan.plan_days].sort((a, b) => a.weekday - b.weekday);
  return (
    <ol className="space-y-3">
      {days.map((d) => {
        const exercises = [...(d.routines?.routine_exercises ?? [])].sort((a, b) => a.position - b.position);
        return (
          <li key={d.weekday} className="rounded-lg border border-line bg-ink-1">
            <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
              <p className="font-semibold">{d.routines?.name}</p>
              <p className="eyebrow">{WEEKDAY_LABELS[d.weekday as Weekday]}</p>
            </div>
            <ul className="divide-y divide-line">
              {exercises.map((e, i) => (
                <li key={i} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                  <span className="text-chalk-dim">{e.exercises?.name}</span>
                  <span className="shrink-0 text-xs text-steel tabular">
                    {e.sets} × {formatRange(e.rep_min, e.rep_max)}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}

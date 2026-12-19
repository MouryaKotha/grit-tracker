import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DIFFICULTY_LABELS, type Difficulty } from "@/lib/domain";
import type { PlanWithDays } from "../queries";
import { WeekStrip } from "./week-strip";

export function TemplateCard({ plan, recommended }: { plan: PlanWithDays; recommended?: boolean }) {
  const days = plan.plan_days.map((d) => ({ weekday: d.weekday, name: d.routines?.name ?? null }));
  return (
    <li className="relative flex flex-col rounded-lg border border-line bg-ink-1 p-5 transition-colors hover:border-line-strong">
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        <Badge>{DIFFICULTY_LABELS[plan.level as Difficulty]}</Badge>
        <Badge variant="outline">{days.length} days</Badge>
        {recommended && <Badge variant="solid">Recommended for you</Badge>}
      </div>
      <h3 className="mb-1.5 text-lg font-semibold leading-tight">
        <Link href={`/plans/templates/${plan.slug}`} className="after:absolute after:inset-0">
          {plan.name}
        </Link>
      </h3>
      <p className="mb-5 text-sm text-steel">{plan.summary}</p>
      <WeekStrip days={days} className="mt-auto" />
    </li>
  );
}

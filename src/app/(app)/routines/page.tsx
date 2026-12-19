import type { Metadata } from "next";
import Link from "next/link";
import { ListChecks, Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { listMyRoutines } from "@/features/routines/queries";
import { RoutineActionsMenu } from "@/features/routines/components/routine-actions-menu";
import { MUSCLE_LABELS, type MuscleGroup } from "@/lib/domain";
import { plural } from "@/lib/utils";

export const metadata: Metadata = { title: "Routines" };

export default async function RoutinesPage() {
  const routines = await listMyRoutines();
  return (
    <>
      <PageHeader
        eyebrow="Build"
        title="Routines"
        description="A routine is one session: the exercises, sets, reps and rest. Schedule routines into a plan to build your week."
        actions={
          <Link href="/routines/new" className={buttonVariants()}>
            <Plus /> New routine
          </Link>
        }
      />
      {routines.length === 0 ? (
        <EmptyState
          icon={ListChecks}
          title="No routines yet"
          description="Build one from scratch, or adopt a training plan to get a full week of routines you can edit."
          action={
            <div className="flex flex-wrap gap-2">
              <Link href="/routines/new" className={buttonVariants()}>
                <Plus /> New routine
              </Link>
              <Link href="/plans" className={buttonVariants({ variant: "outline" })}>
                Browse plans
              </Link>
            </div>
          }
        />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {routines.map((r) => (
            <li key={r.id} className="relative flex flex-col rounded-lg border border-line bg-ink-1 p-5 transition-colors hover:border-line-strong">
              <div className="mb-2 flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold leading-tight">
                  <Link href={`/routines/${r.id}`} className="after:absolute after:inset-0">
                    {r.name}
                  </Link>
                </h2>
                <RoutineActionsMenu id={r.id} name={r.name} inPlans={r.plans} />
              </div>
              {r.description && <p className="mb-3 text-sm text-steel">{r.description}</p>}
              <p className="mb-4 line-clamp-2 text-sm text-chalk-dim">{r.exerciseNames.join(" · ") || "No exercises yet"}</p>
              <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
                <span className="mr-2 text-xs text-steel tabular">
                  {plural(r.exerciseCount, "exercise")} · {plural(r.setCount, "set")}
                </span>
                {r.muscles.slice(0, 4).map((m) => (
                  <Badge key={m}>{MUSCLE_LABELS[m as MuscleGroup]}</Badge>
                ))}
                {r.plans.map((p) => (
                  <Badge key={p} variant="outline">{p}</Badge>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

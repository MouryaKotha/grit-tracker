import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { getTemplateBySlug } from "@/features/plans/queries";
import { AdoptPlanButton } from "@/features/plans/components/adopt-plan-button";
import { PlanRoutineList } from "@/features/plans/components/plan-routine-list";
import { WeekStrip } from "@/features/plans/components/week-strip";
import { DIFFICULTY_LABELS, FITNESS_GOAL_LABELS, type Difficulty, type FitnessGoal } from "@/lib/domain";

export async function generateMetadata({ params }: PageProps<"/plans/templates/[slug]">): Promise<Metadata> {
  const plan = await getTemplateBySlug((await params).slug);
  return { title: plan?.name ?? "Plan" };
}

export default async function TemplatePage({ params }: PageProps<"/plans/templates/[slug]">) {
  const plan = await getTemplateBySlug((await params).slug);
  if (!plan) notFound();
  const days = plan.plan_days.map((d) => ({ weekday: d.weekday, name: d.routines?.name ?? null }));
  const totalSets = plan.plan_days.reduce((n, d) => n + (d.routines?.routine_exercises.reduce((m, e) => m + e.sets, 0) ?? 0), 0);

  return (
    <>
      <Link href="/plans" className="mb-6 inline-flex items-center gap-1.5 text-sm text-steel hover:text-chalk">
        <ArrowLeft className="size-4" /> All plans
      </Link>
      <PageHeader
        eyebrow="Template"
        title={plan.name}
        description={plan.description}
        actions={<AdoptPlanButton templateId={plan.id} size="lg" />}
      />
      <div className="mb-8 flex flex-wrap gap-1.5">
        <Badge>{DIFFICULTY_LABELS[plan.level as Difficulty]}</Badge>
        <Badge variant="outline">{days.length} days a week</Badge>
        {plan.goal && <Badge variant="outline">{FITNESS_GOAL_LABELS[plan.goal as FitnessGoal]}</Badge>}
        <Badge variant="outline">{totalSets} sets a week</Badge>
      </div>
      <WeekStrip days={days} className="mb-10" />
      <PlanRoutineList plan={plan} />
    </>
  );
}

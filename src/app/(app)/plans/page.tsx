import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { requireOnboardedViewer } from "@/lib/auth/session";
import { listMyPlans, listTemplatePlans } from "@/features/plans/queries";
import { TemplateCard } from "@/features/plans/components/template-card";
import { WeekStrip } from "@/features/plans/components/week-strip";
import { NewPlanDialog } from "@/features/plans/components/new-plan-dialog";
import { recommendPlan } from "@/features/plans/recommend";
import { DIFFICULTY_LABELS, type Difficulty } from "@/lib/domain";

export const metadata: Metadata = { title: "Training plans" };

export default async function PlansPage() {
  const viewer = await requireOnboardedViewer();
  const [mine, templates] = await Promise.all([listMyPlans(viewer.id), listTemplatePlans()]);
  const rec = recommendPlan({
    trainingDaysPerWeek: viewer.profile.training_days_per_week,
    experienceLevel: viewer.profile.experience_level,
    fitnessGoal: viewer.profile.fitness_goal,
    trainingStyle: viewer.profile.training_style,
  });

  return (
    <>
      <PageHeader
        eyebrow="Program"
        title="Plans"
        description="A plan maps routines onto your week. Start from a proven template and change anything, or build your own."
        actions={<NewPlanDialog level={(viewer.profile.experience_level as Difficulty) ?? "beginner"} />}
      />

      {mine.length > 0 && (
        <section aria-labelledby="mine-heading" className="mb-14">
          <h2 id="mine-heading" className="eyebrow mb-4">Your plans</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {mine.map((p) => (
              <li key={p.id} className="relative rounded-lg border border-line bg-ink-1 p-5 transition-colors hover:border-line-strong">
                <div className="mb-3 flex flex-wrap items-center gap-1.5">
                  {p.is_active && <Badge variant="solid">Active</Badge>}
                  <Badge>{DIFFICULTY_LABELS[p.level as Difficulty]}</Badge>
                  <Badge variant="outline">{p.plan_days.length} days</Badge>
                </div>
                <h3 className="mb-4 flex items-center justify-between text-lg font-semibold">
                  <Link href={`/plans/${p.id}`} className="after:absolute after:inset-0">{p.name}</Link>
                  <ArrowRight className="size-4 text-steel" aria-hidden />
                </h3>
                <WeekStrip days={p.plan_days.map((d) => ({ weekday: d.weekday, name: d.routines?.name ?? null }))} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="templates-heading">
        <h2 id="templates-heading" className="eyebrow mb-1">Template library</h2>
        <p className="mb-4 text-sm text-steel">Using a template copies it into your account. Your copy is fully editable.</p>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((t) => (
            <TemplateCard key={t.id} plan={t} recommended={t.slug === rec.slug} />
          ))}
        </ul>
      </section>
    </>
  );
}

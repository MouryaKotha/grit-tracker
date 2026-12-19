import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FormNotice } from "@/components/ui/field";
import { requireOnboardedViewer } from "@/lib/auth/session";
import { getMyPlan } from "@/features/plans/queries";
import { listMyRoutines } from "@/features/routines/queries";
import { PlanEditor } from "@/features/plans/components/plan-editor";

export const metadata: Metadata = { title: "Edit plan" };

export default async function PlanPage({ params, searchParams }: PageProps<"/plans/[id]">) {
  const viewer = await requireOnboardedViewer();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [plan, routines] = await Promise.all([getMyPlan(id, viewer.id), listMyRoutines()]);
  if (!plan) notFound();

  const schedule: Record<number, string | undefined> = {};
  for (const d of plan.plan_days) schedule[d.weekday] = d.routine_id;

  return (
    <>
      <Link href="/plans" className="mb-6 inline-flex items-center gap-1.5 text-sm text-steel hover:text-chalk">
        <ArrowLeft className="size-4" /> All plans
      </Link>
      <PageHeader eyebrow={plan.is_active ? "Active plan" : "Plan"} title={plan.name} />
      {sp.adopted === "1" && (
        <div className="mb-8">
          <FormNotice message="Plan added to your account and set as active. Every routine is now yours to edit." />
        </div>
      )}
      <PlanEditor
        plan={plan}
        schedule={schedule}
        routines={routines.map((r) => ({ id: r.id, name: r.name, exerciseCount: r.exerciseCount }))}
      />
    </>
  );
}

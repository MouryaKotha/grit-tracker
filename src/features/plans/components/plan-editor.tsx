"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Copy, Pause, Pencil, Plus, Trash2, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DIFFICULTIES, DIFFICULTY_LABELS, FITNESS_GOALS, FITNESS_GOAL_LABELS, WEEKDAYS, WEEKDAY_LABELS, type Weekday } from "@/lib/domain";
import { plural } from "@/lib/utils";
import {
  assignPlanDayAction,
  deletePlanAction,
  duplicatePlanAction,
  setActivePlanAction,
  updatePlanDetailsAction,
  type PlanDetailsInput,
} from "../actions";

type Props = {
  plan: {
    id: string;
    name: string;
    description: string | null;
    level: string;
    goal: string | null;
    is_active: boolean;
  };
  schedule: Record<number, string | undefined>;
  routines: { id: string; name: string; exerciseCount: number }[];
};

export function PlanEditor({ plan, schedule, routines }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [days, setDays] = useState(schedule);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteRoutines, setDeleteRoutines] = useState(true);
  const form = useForm<PlanDetailsInput>({
    defaultValues: {
      name: plan.name,
      description: plan.description ?? "",
      level: plan.level as PlanDetailsInput["level"],
      goal: (plan.goal ?? null) as PlanDetailsInput["goal"],
    },
  });

  const run = (fn: () => Promise<{ ok: boolean; error?: string; message?: string } | void>, success?: string) =>
    start(async () => {
      const res = await fn();
      if (res && !res.ok) return void toast.error(res.error);
      if (success) toast.success(success);
      router.refresh();
    });

  const routineName = (id?: string) => routines.find((r) => r.id === id)?.name;
  const trainingDays = Object.values(days).filter(Boolean).length;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <section aria-labelledby="schedule-heading">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 id="schedule-heading" className="eyebrow">
              Weekly schedule
            </h2>
            <p className="mt-1 text-sm text-steel">
              {plural(trainingDays, "training day")}, {7 - trainingDays} rest
            </p>
          </div>
          <Link href="/routines/new" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <Plus /> New routine
          </Link>
        </div>
        <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line">
          {WEEKDAYS.map((d) => {
            const current = days[d];
            return (
              <li key={d} className="flex flex-col gap-2 bg-ink-1 p-4 sm:flex-row sm:items-center sm:gap-4">
                <label htmlFor={`day-${d}`} className="w-28 shrink-0 text-sm font-semibold">
                  {WEEKDAY_LABELS[d as Weekday]}
                </label>
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <NativeSelect
                    id={`day-${d}`}
                    value={current ?? ""}
                    disabled={pending}
                    onChange={(e) => {
                      const value = e.target.value || null;
                      const prev = days[d];
                      setDays((s) => ({ ...s, [d]: value ?? undefined }));
                      start(async () => {
                        const res = await assignPlanDayAction(plan.id, d, value);
                        if (!res.ok) {
                          setDays((s) => ({ ...s, [d]: prev }));
                          toast.error(res.error);
                        } else router.refresh();
                      });
                    }}
                    className="min-w-0 flex-1"
                  >
                    <option value="">Rest day</option>
                    {routines.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({plural(r.exerciseCount, "exercise")})
                      </option>
                    ))}
                  </NativeSelect>
                  {current && (
                    <Link
                      href={`/routines/${current}`}
                      className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                        className: "shrink-0",
                      })}
                      aria-label={`Edit ${routineName(current)}`}
                    >
                      <Pencil /> Edit
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        {routines.length === 0 && (
          <p className="mt-3 text-sm text-steel">
            You have no routines yet.{" "}
            <Link href="/routines/new" className="text-chalk underline">
              Create one
            </Link>{" "}
            to schedule it here.
          </p>
        )}
      </section>

      <aside className="space-y-6">
        <div className="rounded-lg border border-line bg-ink-1 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="eyebrow">Status</h2>
            {plan.is_active ? <Badge variant="solid">Active</Badge> : <Badge>Inactive</Badge>}
          </div>
          {plan.is_active ? (
            <Button
              variant="outline"
              className="w-full"
              loading={pending}
              onClick={() => run(() => setActivePlanAction(null), "Plan paused")}
            >
              <Pause /> Pause plan
            </Button>
          ) : (
            <Button className="w-full" loading={pending} onClick={() => run(() => setActivePlanAction(plan.id), "Plan is now active")}>
              <Zap /> Make active
            </Button>
          )}
          <p className="mt-3 text-xs text-steel">
            Your active plan decides today&apos;s workout on the dashboard. Only one plan can be active.
          </p>
        </div>

        <form
          className="space-y-4 rounded-lg border border-line bg-ink-1 p-5"
          onSubmit={form.handleSubmit((values) => run(() => updatePlanDetailsAction(plan.id, values), "Plan saved"))}
        >
          <h2 className="eyebrow">Details</h2>
          <Field label="Name" htmlFor="plan-name">
            <Input id="plan-name" required maxLength={80} {...form.register("name", { required: true })} />
          </Field>
          <Field label="Notes" htmlFor="plan-description" optional>
            <Textarea id="plan-description" rows={3} maxLength={1000} {...form.register("description")} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Level" htmlFor="plan-level">
              <NativeSelect id="plan-level" {...form.register("level")}>
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {DIFFICULTY_LABELS[d]}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field label="Goal" htmlFor="plan-goal">
              <NativeSelect id="plan-goal" {...form.register("goal", { setValueAs: (v) => v || null })}>
                <option value="">None</option>
                {FITNESS_GOALS.map((g) => (
                  <option key={g} value={g}>
                    {FITNESS_GOAL_LABELS[g]}
                  </option>
                ))}
              </NativeSelect>
            </Field>
          </div>
          <Button type="submit" variant="secondary" className="w-full" loading={pending}>
            Save details
          </Button>
        </form>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" loading={pending} onClick={() => run(() => duplicatePlanAction(plan.id))}>
            <Copy /> Duplicate
          </Button>
          <Button variant="outline" className="flex-1" onClick={() => setDeleteOpen(true)}>
            <Trash2 /> Delete
          </Button>
        </div>
      </aside>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {plan.name}?</DialogTitle>
            <DialogDescription>Your logged workouts are kept. This cannot be undone.</DialogDescription>
          </DialogHeader>
          <label className="flex items-start gap-3 p-5 text-sm">
            <input
              type="checkbox"
              checked={deleteRoutines}
              onChange={(e) => setDeleteRoutines(e.target.checked)}
              className="mt-0.5 size-4 accent-[var(--chalk)]"
            />
            <span>Also delete this plan&apos;s routines that are not used by another plan.</span>
          </label>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" loading={pending} onClick={() => run(() => deletePlanAction(plan.id, deleteRoutines))}>
              Delete plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { Check, Clock, Plus, Trash2, Flag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExercisePicker, type PickerOption } from "@/features/exercises/components/exercise-picker";
import { cn, formatRange } from "@/lib/utils";
import { displayWeight, toKg, weightUnit } from "@/lib/units";
import type { UnitSystem } from "@/lib/domain";
import type { WorkoutDetail } from "../queries";
import {
  addExercisesToWorkoutAction,
  addSetAction,
  discardWorkoutAction,
  finishWorkoutAction,
  removeSetAction,
  updateSetAction,
} from "../actions";
import { useRestTimer } from "../rest-timer-store";
import { RestTimerBar } from "./rest-timer";

type SetRow = {
  id: string;
  exerciseId: string | null;
  exerciseName: string;
  slug: string | null;
  position: number;
  setNumber: number;
  targetMin: number | null;
  targetMax: number | null;
  rest: number | null;
  weight: string;
  reps: string;
  completed: boolean;
};

type Previous = Record<string, { setNumber: number; weightKg: number | null; reps: number | null }[]>;

function toRows(workout: WorkoutDetail, unit: UnitSystem): SetRow[] {
  return [...workout.workout_sets]
    .sort((a, b) => a.exercise_position - b.exercise_position || a.set_number - b.set_number)
    .map((s) => ({
      id: s.id,
      exerciseId: s.exercise_id,
      exerciseName: s.exercise_name,
      slug: s.exercises?.slug ?? null,
      position: s.exercise_position,
      setNumber: s.set_number,
      targetMin: s.target_rep_min,
      targetMax: s.target_rep_max,
      rest: s.rest_seconds,
      weight: s.weight_kg == null ? "" : String(displayWeight(Number(s.weight_kg), unit, 2)),
      reps: s.reps == null ? "" : String(s.reps),
      completed: s.completed,
    }));
}

function useElapsed(startedAt: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const secs = Math.max(0, Math.floor((now - new Date(startedAt).getTime()) / 1000));
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}

export function WorkoutLogger({
  workout,
  unit,
  previous,
  options,
}: {
  workout: WorkoutDetail;
  unit: UnitSystem;
  previous: Previous;
  options: PickerOption[];
}) {
  const [rows, setRows] = useState<SetRow[]>(() => toRows(workout, unit));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [confirm, setConfirm] = useState<"finish" | "discard" | null>(null);
  const [pending, start] = useTransition();
  const startRest = useRestTimer((s) => s.start);
  const elapsed = useElapsed(workout.started_at);
  const wu = weightUnit(unit);

  // Re-sync local rows when the server sends a fresh workout (for example after adding exercises).
  const [synced, setSynced] = useState({ workout, unit });
  if (synced.workout !== workout || synced.unit !== unit) {
    setSynced({ workout, unit });
    setRows(toRows(workout, unit));
  }

  const groups = useMemo(() => {
    const map = new Map<number, SetRow[]>();
    for (const r of rows) map.set(r.position, [...(map.get(r.position) ?? []), r]);
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [rows]);

  const done = rows.filter((r) => r.completed).length;
  const volume = rows.reduce((v, r) => (r.completed ? v + (Number(r.weight) || 0) * (Number(r.reps) || 0) : v), 0);

  const patch = (id: string, p: Partial<SetRow>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...p } : r)));

  const persist = (row: SetRow, completed: boolean) => {
    const weightNum = row.weight === "" ? null : Number(row.weight);
    const repsNum = row.reps === "" ? null : Number(row.reps);
    if (completed && (repsNum == null || !Number.isFinite(repsNum))) {
      toast.error("Enter reps first.");
      return;
    }
    if (weightNum != null && (!Number.isFinite(weightNum) || weightNum < 0)) {
      toast.error("Weight must be a positive number.");
      return;
    }
    patch(row.id, { completed });
    start(async () => {
      const res = await updateSetAction(row.id, {
        weightKg: weightNum == null ? null : toKg(weightNum, unit),
        reps: repsNum,
        completed,
      });
      if (!res.ok) {
        patch(row.id, { completed: !completed });
        toast.error(res.error);
        return;
      }
      if (completed && row.rest) startRest(row.rest);
    });
  };

  const saveDraft = (row: SetRow) => {
    if (row.completed) persist(row, true);
  };

  return (
    <div className="space-y-6 pb-32">
      <div className="sticky top-14 z-20 -mx-5 grid grid-cols-3 border-y border-line bg-ink px-5 py-3 sm:-mx-8 sm:px-8 lg:top-0 lg:-mx-10 lg:px-10">
        <Stat label="Elapsed" value={elapsed} icon={<Clock className="size-3.5" />} />
        <Stat label="Sets done" value={`${done}/${rows.length}`} />
        <Stat label="Volume" value={`${Math.round(volume).toLocaleString("en-US")} ${wu}`} />
      </div>

      {groups.length === 0 && (
        <div className="rounded-lg border border-dashed border-line-strong p-8 text-center">
          <p className="mb-1 font-semibold">Empty workout</p>
          <p className="mb-4 text-sm text-steel">Add the exercises you are doing today.</p>
          <Button onClick={() => setPickerOpen(true)}><Plus /> Add exercises</Button>
        </div>
      )}

      {groups.map(([position, sets]) => {
        const first = sets[0];
        const prev = first.exerciseId ? previous[first.exerciseId] : undefined;
        return (
          <section key={position} aria-labelledby={`ex-${position}`} className="overflow-hidden rounded-lg border border-line bg-ink-1">
            <header className="flex items-start justify-between gap-3 border-b border-line p-4">
              <div className="min-w-0">
                <h2 id={`ex-${position}`} className="line-clamp-2 text-[17px] font-semibold leading-snug">
                  {first.slug ? <Link href={`/exercises/${first.slug}`} className="hover:underline">{first.exerciseName}</Link> : first.exerciseName}
                </h2>
                <p className="text-xs text-steel tabular">
                  {first.targetMin ? `Target ${formatRange(first.targetMin, first.targetMax ?? first.targetMin)} reps` : "No target"}
                  {first.rest ? ` · ${Math.round(first.rest / 15) * 15}s rest` : ""}
                </p>
              </div>
            </header>
            <div className="grid grid-cols-[2rem_1fr_1fr_1fr_2.75rem] items-center gap-2 px-4 pt-3 text-[11px] uppercase tracking-wider text-steel-dim">
              <span>Set</span>
              <span>Previous</span>
              <span>{wu}</span>
              <span>Reps</span>
              <span className="sr-only">Done</span>
            </div>
            <ul className="space-y-1.5 p-4 pt-2">
              {sets.map((row) => {
                const p = prev?.find((x) => x.setNumber === row.setNumber);
                const pText = p ? `${p.weightKg != null ? displayWeight(p.weightKg, unit) : "0"} × ${p.reps ?? 0}` : "–";
                return (
                  <li
                    key={row.id}
                    className={cn(
                      "grid grid-cols-[2rem_1fr_1fr_1fr_2.75rem] items-center gap-2 rounded-md",
                      row.completed && "bg-ink-2",
                    )}
                  >
                    <button
                      type="button"
                      className="display text-center text-lg text-steel tabular hover:text-red-400"
                      aria-label={`Remove set ${row.setNumber} of ${row.exerciseName}`}
                      title="Remove set"
                      onClick={() => {
                        setRows((rs) => rs.filter((r) => r.id !== row.id));
                        start(async () => {
                          const res = await removeSetAction(row.id);
                          if (!res.ok) toast.error(res.error);
                        });
                      }}
                    >
                      {row.setNumber}
                    </button>
                    <span className="truncate text-xs text-steel tabular">{pText}</span>
                    <Input
                      aria-label={`Set ${row.setNumber} weight in ${wu}`}
                      inputMode="decimal"
                      type="number"
                      step="0.5"
                      min={0}
                      value={row.weight}
                      placeholder={p?.weightKg != null ? String(displayWeight(p.weightKg, unit)) : "0"}
                      onChange={(e) => patch(row.id, { weight: e.target.value })}
                      onBlur={() => saveDraft(rows.find((r) => r.id === row.id)!)}
                      className="h-10 px-2 text-center tabular"
                    />
                    <Input
                      aria-label={`Set ${row.setNumber} reps`}
                      inputMode="numeric"
                      type="number"
                      min={0}
                      value={row.reps}
                      placeholder={row.targetMax ? String(row.targetMax) : ""}
                      onChange={(e) => patch(row.id, { reps: e.target.value })}
                      onBlur={() => saveDraft(rows.find((r) => r.id === row.id)!)}
                      className="h-10 px-2 text-center tabular"
                    />
                    <button
                      type="button"
                      aria-pressed={row.completed}
                      aria-label={row.completed ? `Mark set ${row.setNumber} not done` : `Complete set ${row.setNumber}`}
                      onClick={() => {
                        const current = rows.find((r) => r.id === row.id)!;
                        // Fill reps from the target when left empty, so one tap logs a set as prescribed.
                        const filled = !current.completed && current.reps === "" && current.targetMax ? { ...current, reps: String(current.targetMax) } : current;
                        if (filled !== current) patch(row.id, { reps: filled.reps });
                        persist(filled, !current.completed);
                      }}
                      className={cn(
                        "flex size-10 items-center justify-center rounded-md border transition-colors",
                        row.completed ? "border-chalk bg-chalk text-ink" : "border-line-strong text-steel hover:border-steel hover:text-chalk",
                      )}
                    >
                      <Check className="size-5" />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-line p-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={() =>
                  start(async () => {
                    const res = await addSetAction(workout.id, position);
                    if (!res.ok) return void toast.error(res.error);
                    const last = sets[sets.length - 1];
                    setRows((rs) => [...rs, { ...last, id: res.data.id, setNumber: res.data.setNumber, reps: "", completed: false }]);
                  })
                }
              >
                <Plus /> Add set
              </Button>
            </div>
          </section>
        );
      })}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button variant="outline" className="sm:flex-1" onClick={() => setPickerOpen(true)}>
          <Plus /> Add exercises
        </Button>
        <Button variant="signal" className="sm:flex-1" onClick={() => setConfirm("finish")}>
          <Flag /> Finish workout
        </Button>
      </div>
      <Button variant="ghost" className="w-full text-steel" onClick={() => setConfirm("discard")}>
        <Trash2 /> Discard workout
      </Button>

      <ExercisePicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        options={options}
        onAdd={(selected) =>
          start(async () => {
            const res = await addExercisesToWorkoutAction(
              workout.id,
              selected.map((o) => ({
                id: o.id,
                name: o.name,
                repMin: o.rep_range_min,
                repMax: o.rep_range_max,
                restSeconds: Math.round((o.rest_seconds_min + o.rest_seconds_max) / 2 / 15) * 15,
              })),
            );
            if (!res.ok) toast.error(res.error);
          })
        }
      />

      <Dialog open={confirm !== null} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{confirm === "finish" ? "Finish workout?" : "Discard workout?"}</DialogTitle>
            <DialogDescription>
              {confirm === "finish"
                ? `${done} completed set${done === 1 ? "" : "s"} will be saved. Sets you did not tick off are dropped.`
                : "Everything logged in this session will be deleted. This cannot be undone."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirm(null)}>Keep training</Button>
            <Button
              variant={confirm === "finish" ? "signal" : "destructive"}
              loading={pending}
              onClick={() =>
                start(async () => {
                  const res = confirm === "finish" ? await finishWorkoutAction(workout.id) : await discardWorkoutAction(workout.id);
                  if (res && !res.ok) toast.error(res.error);
                  useRestTimer.getState().stop();
                })
              }
            >
              {confirm === "finish" ? "Save workout" : "Discard"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <RestTimerBar />
    </div>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow flex items-center gap-1.5">{icon}{label}</p>
      <p className="tabular text-lg font-semibold">{value}</p>
    </div>
  );
}

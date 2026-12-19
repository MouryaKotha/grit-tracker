"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, Dumbbell, MessageSquareText, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Field, FormError } from "@/components/ui/field";
import { EmptyState } from "@/components/ui/empty-state";
import { ExercisePicker, type PickerOption } from "@/features/exercises/components/exercise-picker";
import { EQUIPMENT_LABELS, type Equipment } from "@/lib/domain";
import { routineSchema, type RoutineInput, type RoutineValues } from "../schema";
import { saveRoutineAction } from "../actions";

type Props = {
  routineId: string | null;
  defaults: RoutineInput;
  options: PickerOption[];
  defaultRestSeconds: number;
};

export function RoutineBuilder({ routineId, defaults, options, defaultRestSeconds }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});
  const optionById = useMemo(() => new Map(options.map((o) => [o.id, o])), [options]);

  const form = useForm<RoutineInput, unknown, RoutineValues>({ resolver: zodResolver(routineSchema), defaultValues: defaults });
  const { fields, append, remove, move } = useFieldArray({ control: form.control, name: "exercises" });
  const { errors, isDirty } = form.formState;

  const onSubmit = form.handleSubmit((values) => {
    setFormError(null);
    start(async () => {
      const res = await saveRoutineAction(routineId, values);
      if (!res.ok) {
        setFormError(res.error);
        return;
      }
      toast.success("Routine saved");
      form.reset(values);
      if (!routineId) router.replace(`/routines/${res.data.id}`);
      router.refresh();
    });
  });

  const watchedExercises = useWatch({ control: form.control, name: "exercises" });
  const totalSets = (watchedExercises ?? []).reduce((n, e) => n + (Number(e.sets) || 0), 0);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <FormError message={formError} />
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Field label="Routine name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" placeholder="Push A" aria-invalid={!!errors.name} {...form.register("name")} />
        </Field>
        <Field label="Description" htmlFor="description" optional error={errors.description?.message}>
          <Input id="description" placeholder="Chest led push day" {...form.register("description")} />
        </Field>
      </div>

      <section aria-labelledby="exercises-heading">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 id="exercises-heading" className="eyebrow">Exercises</h2>
            <p className="mt-1 text-sm text-steel tabular">
              {fields.length} exercise{fields.length === 1 ? "" : "s"} · {totalSets} working sets
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => setPickerOpen(true)}>
            <Plus /> Add exercises
          </Button>
        </div>
        {errors.exercises?.message && <p className="mb-3 text-sm text-red-400">{errors.exercises.message}</p>}

        {fields.length === 0 ? (
          <EmptyState
            icon={Dumbbell}
            title="No exercises yet"
            description="Add exercises from the library, then set sets, reps and rest for each."
            action={
              <Button type="button" onClick={() => setPickerOpen(true)}>
                <Plus /> Add exercises
              </Button>
            }
          />
        ) : (
          <ol className="space-y-3">
            <AnimatePresence initial={false}>
              {fields.map((field, index) => {
                const opt = optionById.get(form.getValues(`exercises.${index}.exerciseId`));
                const rowErrors = errors.exercises?.[index];
                const notesOpen = openNotes[field.id] || !!form.getValues(`exercises.${index}.notes`);
                return (
                  <motion.li
                    key={field.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-lg border border-line bg-ink-1"
                  >
                    <div className="flex items-start gap-3 p-4">
                      <span className="display mt-0.5 w-6 shrink-0 text-xl text-steel tabular">{String(index + 1).padStart(2, "0")}</span>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 font-semibold leading-snug">{opt?.name ?? "Unknown exercise"}</p>
                        <p className="text-xs text-steel">{opt ? EQUIPMENT_LABELS[opt.equipment as Equipment] : ""}</p>
                      </div>
                      <div className="flex shrink-0 items-center">
                        <Button type="button" variant="ghost" size="icon-sm" disabled={index === 0} onClick={() => move(index, index - 1)} aria-label={`Move ${opt?.name ?? "exercise"} up`}>
                          <ArrowUp />
                        </Button>
                        <Button type="button" variant="ghost" size="icon-sm" disabled={index === fields.length - 1} onClick={() => move(index, index + 1)} aria-label={`Move ${opt?.name ?? "exercise"} down`}>
                          <ArrowDown />
                        </Button>
                        <Button type="button" variant="ghost" size="icon-sm" onClick={() => setOpenNotes((n) => ({ ...n, [field.id]: !notesOpen }))} aria-label="Exercise notes" aria-pressed={notesOpen}>
                          <MessageSquareText />
                        </Button>
                        <Button type="button" variant="ghost" size="icon-sm" onClick={() => remove(index)} aria-label={`Remove ${opt?.name ?? "exercise"}`}>
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 border-t border-line p-4 pt-3">
                      <NumberCell label="Sets" error={rowErrors?.sets?.message} {...form.register(`exercises.${index}.sets`, { valueAsNumber: true })} />
                      <NumberCell label="Reps min" error={rowErrors?.repMin?.message} {...form.register(`exercises.${index}.repMin`, { valueAsNumber: true })} />
                      <NumberCell label="Reps max" error={rowErrors?.repMax?.message} {...form.register(`exercises.${index}.repMax`, { valueAsNumber: true })} />
                      <NumberCell label="Rest (s)" step={15} error={rowErrors?.restSeconds?.message} {...form.register(`exercises.${index}.restSeconds`, { valueAsNumber: true })} />
                    </div>
                    {notesOpen && (
                      <div className="border-t border-line p-4 pt-3">
                        <label className="sr-only" htmlFor={`notes-${field.id}`}>Notes</label>
                        <Textarea
                          id={`notes-${field.id}`}
                          rows={2}
                          placeholder="Cues, tempo, machine settings"
                          className="min-h-16"
                          {...form.register(`exercises.${index}.notes`)}
                        />
                      </div>
                    )}
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
        )}
      </section>

      <div className="sticky bottom-20 z-20 flex items-center gap-3 rounded-lg border border-line bg-ink-1/95 p-3 lg:bottom-4">
        <p className="hidden text-sm text-steel sm:block">{isDirty ? "Unsaved changes" : routineId ? "All changes saved" : "New routine"}</p>
        <div className="ml-auto flex gap-2">
          <Button type="button" variant="ghost" asChild>
            <Link href="/routines">Back</Link>
          </Button>
          <Button type="submit" loading={pending}>
            Save routine
          </Button>
        </div>
      </div>

      <ExercisePicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        options={options}
        onAdd={(selected) =>
          selected.forEach((o) =>
            append({
              exerciseId: o.id,
              sets: 3,
              repMin: o.rep_range_min,
              repMax: o.rep_range_max,
              restSeconds: Math.round((o.rest_seconds_min + o.rest_seconds_max) / 2 / 15) * 15 || defaultRestSeconds,
              notes: "",
            }),
          )
        }
      />
    </form>
  );
}

function NumberCell({ label, error, ...props }: { label: string; error?: string } & React.ComponentProps<"input">) {
  const id = `${props.name}`;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block truncate text-[11px] text-steel">{label}</label>
      <Input id={id} type="number" inputMode="numeric" className="h-10 px-2.5 text-center tabular" aria-invalid={!!error} {...props} />
      {error && <p className="mt-1 text-[11px] text-red-400">{error}</p>}
    </div>
  );
}

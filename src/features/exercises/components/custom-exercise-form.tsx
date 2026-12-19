"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { Field, FormError } from "@/components/ui/field";
import { ToggleChip } from "@/components/ui/toggle-chip";
import {
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  EQUIPMENT,
  EQUIPMENT_LABELS,
  MECHANICS,
  MECHANIC_LABELS,
  MUSCLE_GROUPS,
  MUSCLE_LABELS,
  type MuscleGroup,
} from "@/lib/domain";
import { customExerciseSchema, type CustomExerciseInput, type CustomExerciseValues } from "../schema";
import { createCustomExerciseAction, updateCustomExerciseAction } from "../actions";

export function CustomExerciseForm({ exerciseId, defaults }: { exerciseId?: string; defaults?: Partial<CustomExerciseInput> }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<CustomExerciseInput, unknown, CustomExerciseValues>({
    resolver: zodResolver(customExerciseSchema),
    defaultValues: {
      name: "",
      description: "",
      primaryMuscles: [],
      secondaryMuscles: [],
      equipment: "dumbbell",
      difficulty: "beginner",
      mechanic: "compound",
      repRangeMin: 8,
      repRangeMax: 12,
      restSecondsMin: 60,
      restSecondsMax: 120,
      instructions: "",
      ...defaults,
    },
  });
  const { errors } = form.formState;

  const onSubmit = form.handleSubmit((values) => {
    setFormError(null);
    start(async () => {
      const res = exerciseId ? await updateCustomExerciseAction(exerciseId, values) : await createCustomExerciseAction(values);
      if (!res.ok) {
        setFormError(res.error);
        return;
      }
      toast.success(res.message ?? "Saved");
      router.push(`/exercises/${res.data.slug}`);
      router.refresh();
    });
  });

  const muscleChips = (name: "primaryMuscles" | "secondaryMuscles", label: string) => (
    <Controller
      control={form.control}
      name={name}
      render={({ field }) => {
        const value = (field.value ?? []) as MuscleGroup[];
        return (
          <div role="group" aria-label={label} className="flex flex-wrap gap-2">
            {MUSCLE_GROUPS.map((m) => (
              <ToggleChip
                key={m}
                selected={value.includes(m)}
                onToggle={() => field.onChange(value.includes(m) ? value.filter((x) => x !== m) : [...value, m])}
              >
                {MUSCLE_LABELS[m]}
              </ToggleChip>
            ))}
          </div>
        );
      }}
    />
  );

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-7" noValidate>
      <FormError message={formError} />
      <Field label="Name" htmlFor="name" error={errors.name?.message}>
        <Input id="name" aria-invalid={!!errors.name} {...form.register("name")} />
      </Field>
      <Field label="Short description" htmlFor="description" optional error={errors.description?.message}>
        <Input id="description" {...form.register("description")} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Equipment" htmlFor="equipment" error={errors.equipment?.message}>
          <NativeSelect id="equipment" {...form.register("equipment")}>
            {EQUIPMENT.map((e) => (
              <option key={e} value={e}>{EQUIPMENT_LABELS[e]}</option>
            ))}
          </NativeSelect>
        </Field>
        <Field label="Difficulty" htmlFor="difficulty">
          <NativeSelect id="difficulty" {...form.register("difficulty")}>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{DIFFICULTY_LABELS[d]}</option>
            ))}
          </NativeSelect>
        </Field>
        <Field label="Category" htmlFor="mechanic">
          <NativeSelect id="mechanic" {...form.register("mechanic")}>
            {MECHANICS.map((m) => (
              <option key={m} value={m}>{MECHANIC_LABELS[m]}</option>
            ))}
          </NativeSelect>
        </Field>
      </div>
      <Field label="Primary muscles" error={errors.primaryMuscles?.message}>
        {muscleChips("primaryMuscles", "Primary muscles")}
      </Field>
      <Field label="Secondary muscles" optional error={errors.secondaryMuscles?.message}>
        {muscleChips("secondaryMuscles", "Secondary muscles")}
      </Field>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        <Field label="Reps from" htmlFor="repRangeMin" error={errors.repRangeMin?.message}>
          <Input id="repRangeMin" type="number" inputMode="numeric" {...form.register("repRangeMin", { valueAsNumber: true })} />
        </Field>
        <Field label="Reps to" htmlFor="repRangeMax" error={errors.repRangeMax?.message}>
          <Input id="repRangeMax" type="number" inputMode="numeric" {...form.register("repRangeMax", { valueAsNumber: true })} />
        </Field>
        <Field label="Rest from (s)" htmlFor="restSecondsMin" error={errors.restSecondsMin?.message}>
          <Input id="restSecondsMin" type="number" inputMode="numeric" step={15} {...form.register("restSecondsMin", { valueAsNumber: true })} />
        </Field>
        <Field label="Rest to (s)" htmlFor="restSecondsMax" error={errors.restSecondsMax?.message}>
          <Input id="restSecondsMax" type="number" inputMode="numeric" step={15} {...form.register("restSecondsMax", { valueAsNumber: true })} />
        </Field>
      </div>
      <Field label="Instructions" htmlFor="instructions" optional hint="One step per line." error={errors.instructions?.message}>
        <Textarea id="instructions" rows={6} {...form.register("instructions")} />
      </Field>
      <div className="flex gap-3">
        <Button type="submit" size="lg" loading={pending}>
          {exerciseId ? "Save changes" : "Create exercise"}
        </Button>
        <Button type="button" variant="ghost" size="lg" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

"use client";

import { Controller, type UseFormReturn } from "react-hook-form";
import { Input, Textarea } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { ToggleChip } from "@/components/ui/toggle-chip";
import { cn } from "@/lib/utils";
import {
  ACTIVITY_LEVELS,
  ACTIVITY_LEVEL_LABELS,
  AVAILABLE_EQUIPMENT,
  AVAILABLE_EQUIPMENT_LABELS,
  EXPERIENCE_LABELS,
  EXPERIENCE_LEVELS,
  FITNESS_GOALS,
  FITNESS_GOAL_LABELS,
  MUSCLE_REGION_KEYS,
  MUSCLE_REGION_LABELS,
  SESSION_DURATIONS,
  TRAINING_STYLES,
  TRAINING_STYLE_LABELS,
  type UnitSystem,
} from "@/lib/domain";
import type { ProfileInput, ProfileValues } from "../schema";
import { HeightInput, WeightInput } from "./measurement-inputs";

export type ProfileForm = UseFormReturn<ProfileInput, unknown, ProfileValues>;

const DIFFICULTY_NAMES: Record<string, string> = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };

function OptionCards<T extends string>({
  name,
  options,
  labels,
  value,
  onChange,
  descriptions,
  columns = 2,
}: {
  name: string;
  options: readonly T[];
  labels: Record<T, string>;
  value: T | undefined;
  onChange: (v: T) => void;
  descriptions?: Partial<Record<T, string>>;
  columns?: 1 | 2 | 3;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className={cn("grid gap-2", columns === 2 && "sm:grid-cols-2", columns === 3 && "grid-cols-2 sm:grid-cols-3")}
    >
      {options.map((opt) => {
        const selected = value === opt;
        return (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt)}
            className={cn(
              "flex min-h-12 flex-col items-start justify-center rounded-md border px-3.5 py-2.5 text-left transition-colors",
              selected ? "border-chalk bg-chalk text-ink" : "border-line-strong bg-ink-1 hover:border-steel-dim",
            )}
          >
            <span className="text-sm font-semibold">{labels[opt]}</span>
            {descriptions?.[opt] && (
              <span className={cn("mt-0.5 text-xs", selected ? "text-ink/70" : "text-steel")}>{descriptions[opt]}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function MultiChips<T extends string>({
  options,
  labels,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  labels: Record<T, string>;
  value: T[];
  onChange: (v: T[]) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <ToggleChip
          key={opt}
          selected={value.includes(opt)}
          onToggle={() => onChange(value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt])}
        >
          {labels[opt]}
        </ToggleChip>
      ))}
    </div>
  );
}

export function BasicsSection({ form }: { form: ProfileForm }) {
  const { register, control, formState, watch } = form;
  const errors = formState.errors;
  const unitSystem = (watch("unitSystem") ?? "metric") as UnitSystem;
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="What should we call you?" htmlFor="displayName" error={errors.displayName?.message} className="sm:col-span-2">
        <Input id="displayName" autoComplete="given-name" aria-invalid={!!errors.displayName} {...register("displayName")} />
      </Field>
      <Field label="Units" className="sm:col-span-2">
        <Controller
          control={control}
          name="unitSystem"
          render={({ field }) => (
            <div role="radiogroup" aria-label="Units" className="flex gap-2">
              <ToggleChip role="radio" selected={field.value === "metric"} onToggle={() => field.onChange("metric")}>
                Metric (kg, cm)
              </ToggleChip>
              <ToggleChip role="radio" selected={field.value === "imperial"} onToggle={() => field.onChange("imperial")}>
                Imperial (lb, ft)
              </ToggleChip>
            </div>
          )}
        />
      </Field>
      <Field label="Age" htmlFor="age" error={errors.age?.message}>
        <Input id="age" type="number" inputMode="numeric" aria-invalid={!!errors.age} {...register("age", { valueAsNumber: true })} />
      </Field>
      <Field label="Height" htmlFor="heightCm" error={errors.heightCm?.message}>
        <Controller
          control={control}
          name="heightCm"
          render={({ field }) => (
            <HeightInput
              key={unitSystem}
              id="heightCm"
              unitSystem={unitSystem}
              valueCm={field.value as number | undefined}
              onChange={field.onChange}
              invalid={!!errors.heightCm}
            />
          )}
        />
      </Field>
      <Field label="Bodyweight" htmlFor="weightKg" error={errors.weightKg?.message} hint="Logged as your first bodyweight entry.">
        <Controller
          control={control}
          name="weightKg"
          render={({ field }) => (
            <WeightInput
              key={unitSystem}
              id="weightKg"
              unitSystem={unitSystem}
              valueKg={field.value as number | undefined}
              onChange={field.onChange}
              invalid={!!errors.weightKg}
            />
          )}
        />
      </Field>
    </div>
  );
}

export function GoalSection({ form }: { form: ProfileForm }) {
  const { control, formState } = form;
  const errors = formState.errors;
  return (
    <div className="space-y-7">
      <Field label="Main goal" error={errors.fitnessGoal?.message}>
        <Controller
          control={control}
          name="fitnessGoal"
          render={({ field }) => (
            <OptionCards name="Main goal" options={FITNESS_GOALS} labels={FITNESS_GOAL_LABELS} value={field.value} onChange={field.onChange} />
          )}
        />
      </Field>
      <Field label="Training experience" error={errors.experienceLevel?.message}>
        <Controller
          control={control}
          name="experienceLevel"
          render={({ field }) => (
            <OptionCards
              name="Training experience"
              options={EXPERIENCE_LEVELS}
              labels={DIFFICULTY_NAMES as Record<(typeof EXPERIENCE_LEVELS)[number], string>}
              descriptions={EXPERIENCE_LABELS}
              value={field.value}
              onChange={field.onChange}
              columns={3}
            />
          )}
        />
      </Field>
      <Field label="Preferred training style" error={errors.trainingStyle?.message}>
        <Controller
          control={control}
          name="trainingStyle"
          render={({ field }) => (
            <OptionCards
              name="Preferred training style"
              options={TRAINING_STYLES}
              labels={TRAINING_STYLE_LABELS}
              value={field.value}
              onChange={field.onChange}
              columns={3}
            />
          )}
        />
      </Field>
    </div>
  );
}

export function ScheduleSection({ form }: { form: ProfileForm }) {
  const { control, formState } = form;
  const errors = formState.errors;
  return (
    <div className="space-y-7">
      <Field label="Training days per week" error={errors.trainingDaysPerWeek?.message}>
        <Controller
          control={control}
          name="trainingDaysPerWeek"
          render={({ field }) => (
            <div role="radiogroup" aria-label="Training days per week" className="grid grid-cols-7 gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <ToggleChip
                  key={d}
                  role="radio"
                  selected={field.value === d}
                  onToggle={() => field.onChange(d)}
                  className="justify-center px-0 tabular [&>svg]:hidden"
                  aria-label={`${d} day${d > 1 ? "s" : ""}`}
                >
                  {d}
                </ToggleChip>
              ))}
            </div>
          )}
        />
      </Field>
      <Field label="Time per session" error={errors.sessionDurationMinutes?.message}>
        <Controller
          control={control}
          name="sessionDurationMinutes"
          render={({ field }) => (
            <div role="radiogroup" aria-label="Time per session" className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
              {SESSION_DURATIONS.map((m) => (
                <ToggleChip
                  key={m}
                  role="radio"
                  selected={field.value === m}
                  onToggle={() => field.onChange(m)}
                  className="justify-center tabular [&>svg]:hidden"
                >
                  {m} min
                </ToggleChip>
              ))}
            </div>
          )}
        />
      </Field>
      <Field label="Activity outside training" error={errors.activityLevel?.message}>
        <Controller
          control={control}
          name="activityLevel"
          render={({ field }) => (
            <OptionCards
              name="Activity outside training"
              options={ACTIVITY_LEVELS}
              labels={ACTIVITY_LEVEL_LABELS}
              value={field.value}
              onChange={field.onChange}
              columns={1}
            />
          )}
        />
      </Field>
    </div>
  );
}

export function SetupSection({ form }: { form: ProfileForm }) {
  const { control } = form;
  return (
    <div className="space-y-7">
      <Field label="Equipment you can use" hint="Leave everything unselected if you train with bodyweight only.">
        <Controller
          control={control}
          name="equipment"
          render={({ field }) => (
            <MultiChips
              label="Equipment you can use"
              options={AVAILABLE_EQUIPMENT}
              labels={AVAILABLE_EQUIPMENT_LABELS}
              value={(field.value ?? []) as (typeof AVAILABLE_EQUIPMENT)[number][]}
              onChange={field.onChange}
            />
          )}
        />
      </Field>
      <Field label="Muscle groups to prioritise" hint="Optional. Pick any you want to bring up.">
        <Controller
          control={control}
          name="targetMuscles"
          render={({ field }) => (
            <MultiChips
              label="Muscle groups to prioritise"
              options={MUSCLE_REGION_KEYS}
              labels={MUSCLE_REGION_LABELS}
              value={(field.value ?? []) as (typeof MUSCLE_REGION_KEYS)[number][]}
              onChange={field.onChange}
            />
          )}
        />
      </Field>
    </div>
  );
}

export function LimitsSection({ form }: { form: ProfileForm }) {
  const { register, formState } = form;
  return (
    <Field
      label="Injuries or limitations"
      htmlFor="limitations"
      optional
      hint="For example: left shoulder impingement, avoid overhead pressing. Only you can see this."
      error={formState.errors.limitations?.message}
    >
      <Textarea id="limitations" rows={5} maxLength={1000} {...register("limitations")} />
    </Field>
  );
}

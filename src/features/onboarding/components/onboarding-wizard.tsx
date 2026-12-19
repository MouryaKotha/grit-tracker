"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { profileSchema, ONBOARDING_STEPS, type ProfileInput, type ProfileValues } from "@/features/profile/schema";
import { saveProfileAction } from "@/features/profile/actions";
import {
  BasicsSection,
  GoalSection,
  LimitsSection,
  ScheduleSection,
  SetupSection,
} from "@/features/profile/components/profile-fields";
import { useOnboardingDraft } from "../store";

const SECTIONS = [BasicsSection, GoalSection, ScheduleSection, SetupSection, LimitsSection];
const STEP_COPY = [
  "So we can size your plan and track bodyweight from day one.",
  "This decides which plan we recommend and how your sessions are built.",
  "How much time you really have each week. Be honest, consistency beats ambition.",
  "We only suggest exercises you can do with what you have.",
  "Anything you want to remember when choosing exercises. Optional.",
];

export function OnboardingWizard({ defaults }: { defaults: Partial<ProfileInput> }) {
  const router = useRouter();
  const draft = useOnboardingDraft();
  const [pending, start] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const form = useForm<ProfileInput, unknown, ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { unitSystem: "metric", equipment: [], targetMuscles: [], limitations: "", ...defaults },
    mode: "onTouched",
  });

  // Restore a draft from this tab. Session storage hydrates synchronously, but
  // guard for the async case too. form.reset updates RHF, not React state.
  useEffect(() => {
    const restore = () => {
      const s = useOnboardingDraft.getState();
      if (Object.keys(s.values).length) form.reset({ ...form.getValues(), ...s.values });
    };
    if (useOnboardingDraft.persist.hasHydrated()) restore();
    return useOnboardingDraft.persist.onFinishHydration(restore);
  }, [form]);

  useEffect(() => {
    return form.subscribe({
      formState: { values: true },
      callback: ({ values }) => useOnboardingDraft.getState().saveValues(values as Partial<ProfileInput>),
    });
  }, [form]);

  const step = Math.min(draft.step, ONBOARDING_STEPS.length - 1);
  const Section = SECTIONS[step];
  const isLast = step === ONBOARDING_STEPS.length - 1;

  const goTo = (n: number) => {
    draft.setStep(n);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const next = async () => {
    const valid = await form.trigger(ONBOARDING_STEPS[step].fields as unknown as (keyof ProfileInput)[], { shouldFocus: true });
    if (valid) goTo(step + 1);
  };

  const onValid = (values: ProfileValues) => {
    setFormError(null);
    start(async () => {
      const res = await saveProfileAction(
        { ...values, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
        { completeOnboarding: true },
      );
      if (!res.ok) {
        setFormError(res.error);
        return;
      }
      useOnboardingDraft.getState().reset();
      router.replace("/dashboard?welcome=1");
      router.refresh();
    });
  };

  const onInvalid = (errors: Record<string, unknown>) => {
    // Jump back to the first step with a problem.
    const idx = ONBOARDING_STEPS.findIndex((s) => s.fields.some((f) => f in errors));
    if (idx >= 0 && idx !== step) goTo(idx);
    setFormError("Some answers need attention.");
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-8 flex items-center gap-1.5" aria-hidden>
        {ONBOARDING_STEPS.map((s, i) => (
          <div key={s.key} className={cn("h-1 flex-1 rounded-full", i <= step ? "bg-chalk" : "bg-line")} />
        ))}
      </div>
      <p className="eyebrow mb-3">
        Step {step + 1} of {ONBOARDING_STEPS.length}
      </p>
      <h1 ref={headingRef} tabIndex={-1} className="display mb-3 text-[clamp(2.75rem,8vw,4.5rem)] outline-none">
        {ONBOARDING_STEPS[step].title}
      </h1>
      <p className="mb-8 max-w-lg text-[15px] leading-relaxed text-steel">{STEP_COPY[step]}</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isLast) void form.handleSubmit(onValid, onInvalid)();
          else void next();
        }}
        noValidate
        className="space-y-8"
      >
        <FormError message={formError} />
        <Section form={form} />
        <div className="sticky bottom-0 -mx-5 flex items-center gap-3 border-t border-line bg-background/95 px-5 py-4 sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:">
          {step > 0 && (
            <Button type="button" variant="ghost" onClick={() => goTo(step - 1)}>
              <ArrowLeft /> Back
            </Button>
          )}
          <Button type="submit" size="lg" className="ml-auto min-w-40" loading={pending}>
            {isLast ? "Finish setup" : "Continue"}
            {!isLast && <ArrowRight />}
          </Button>
        </div>
      </form>
    </div>
  );
}

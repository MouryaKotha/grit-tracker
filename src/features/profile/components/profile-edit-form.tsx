"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/field";
import { profileSchema, type ProfileInput, type ProfileValues } from "../schema";
import { saveProfileAction } from "../actions";
import { BasicsSection, GoalSection, LimitsSection, ScheduleSection, SetupSection } from "./profile-fields";

const SECTIONS = [
  { title: "Basics", C: BasicsSection },
  { title: "Goal and experience", C: GoalSection },
  { title: "Schedule", C: ScheduleSection },
  { title: "Equipment and focus", C: SetupSection },
  { title: "Limitations", C: LimitsSection },
];

export function ProfileEditForm({ defaults }: { defaults: Partial<ProfileInput> }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<ProfileInput, unknown, ProfileValues>({ resolver: zodResolver(profileSchema), defaultValues: defaults });

  const onSubmit = form.handleSubmit(
    (values) => {
      setFormError(null);
      start(async () => {
        const res = await saveProfileAction({ ...values, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone });
        if (!res.ok) return void setFormError(res.error);
        toast.success("Profile saved");
        form.reset(values);
        router.refresh();
      });
    },
    () => setFormError("Some answers need attention."),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      <FormError message={formError} />
      {SECTIONS.map(({ title, C }) => (
        <section key={title} className="border-t border-line pt-6">
          <h2 className="mb-5 text-lg font-semibold">{title}</h2>
          <C form={form} />
        </section>
      ))}
      <div className="sticky bottom-20 z-20 flex items-center justify-between gap-3 rounded-lg border border-line bg-ink-1/95 p-3 lg:bottom-4">
        <p className="text-sm text-steel">{form.formState.isDirty ? "Unsaved changes" : "Up to date"}</p>
        <Button type="submit" loading={pending}>Save profile</Button>
      </div>
    </form>
  );
}

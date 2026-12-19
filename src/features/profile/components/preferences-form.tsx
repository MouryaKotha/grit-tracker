"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import type { UnitSystem } from "@/lib/domain";
import { savePreferencesAction } from "../actions";

export function PreferencesForm({ initial }: { initial: { unitSystem: UnitSystem; defaultRestSeconds: number; weekStartsOn: 1 | 7 } }) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [pending, start] = useTransition();
  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const res = await savePreferencesAction(v);
          if (!res.ok) return void toast.error(res.error);
          toast.success("Preferences saved");
          router.refresh();
        });
      }}
    >
      <Field label="Units" htmlFor="pref-units">
        <NativeSelect id="pref-units" value={v.unitSystem} onChange={(e) => setV({ ...v, unitSystem: e.target.value as UnitSystem })}>
          <option value="metric">Metric (kg, cm)</option>
          <option value="imperial">Imperial (lb, ft)</option>
        </NativeSelect>
      </Field>
      <Field label="Default rest (seconds)" htmlFor="pref-rest">
        <Input id="pref-rest" type="number" min={0} max={900} step={15} value={v.defaultRestSeconds} onChange={(e) => setV({ ...v, defaultRestSeconds: Number(e.target.value) })} />
      </Field>
      <div className="sm:col-span-2">
        <Button type="submit" variant="secondary" loading={pending}>Save preferences</Button>
      </div>
    </form>
  );
}

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toKg, weightUnit } from "@/lib/units";
import type { UnitSystem } from "@/lib/domain";
import { logBodyweightAction } from "@/features/workouts/actions";

export function BodyweightForm({ unit, today }: { unit: UnitSystem; today: string }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const n = Number(value);
        if (!value || !Number.isFinite(n)) return void toast.error("Enter your bodyweight.");
        start(async () => {
          const res = await logBodyweightAction(toKg(n, unit), today);
          if (!res.ok) return void toast.error(res.error);
          toast.success("Bodyweight logged");
          setValue("");
          router.refresh();
        });
      }}
    >
      <label htmlFor="bw" className="sr-only">Today&apos;s bodyweight in {weightUnit(unit)}</label>
      <div className="relative flex-1">
        <Input id="bw" type="number" inputMode="decimal" step="0.1" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Today" className="h-10 pr-10" />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-steel">{weightUnit(unit)}</span>
      </div>
      <Button type="submit" variant="secondary" className="h-10" loading={pending}>Log</Button>
    </form>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ToggleChip } from "@/components/ui/toggle-chip";
import { cn } from "@/lib/utils";
import {
  EQUIPMENT_LABELS,
  MUSCLE_LABELS,
  MUSCLE_REGIONS,
  MUSCLE_REGION_KEYS,
  MUSCLE_REGION_LABELS,
  type Equipment,
  type MuscleGroup,
  type MuscleRegion,
} from "@/lib/domain";

export type PickerOption = {
  id: string;
  name: string;
  equipment: string;
  primary_muscles: string[];
  owner_id: string | null;
  rep_range_min: number;
  rep_range_max: number;
  rest_seconds_min: number;
  rest_seconds_max: number;
};

export function ExercisePicker({
  open,
  onOpenChange,
  options,
  onAdd,
  title = "Add exercises",
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  options: PickerOption[];
  onAdd: (selected: PickerOption[]) => void;
  title?: string;
}) {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<MuscleRegion | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const muscles: readonly string[] = region ? MUSCLE_REGIONS[region] : [];
    return options.filter(
      (o) =>
        (!needle || o.name.toLowerCase().includes(needle)) &&
        (!region || o.primary_muscles.some((m) => muscles.includes(m))),
    );
  }, [options, q, region]);

  const close = (o: boolean) => {
    if (!o) {
      setSelected([]);
      setQ("");
      setRegion(null);
    }
    onOpenChange(o);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Select one or more, in the order you want them.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 border-b border-line p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-steel" aria-hidden />
            <Input autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search exercises" className="pl-10" />
          </div>
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4" role="group" aria-label="Muscle group">
            {MUSCLE_REGION_KEYS.map((r) => (
              <ToggleChip key={r} role="radio" selected={region === r} onToggle={() => setRegion(region === r ? null : r)} className="min-h-8 py-1 text-xs [&>svg]:hidden">
                {MUSCLE_REGION_LABELS[r]}
              </ToggleChip>
            ))}
          </div>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto p-2" aria-label="Exercises">
          {filtered.length === 0 && <li className="p-6 text-center text-sm text-steel">No exercises match.</li>}
          {filtered.map((o) => {
            const idx = selected.indexOf(o.id);
            const isSelected = idx >= 0;
            return (
              <li key={o.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelected((s) => (isSelected ? s.filter((x) => x !== o.id) : [...s, o.id]))}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left hover:bg-ink-2",
                    isSelected && "bg-ink-2",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-sm border text-[11px] font-bold tabular",
                      isSelected ? "border-chalk bg-chalk text-ink" : "border-line-strong",
                    )}
                    aria-hidden
                  >
                    {isSelected ? idx + 1 : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{o.name}</span>
                    <span className="block truncate text-xs text-steel">
                      {EQUIPMENT_LABELS[o.equipment as Equipment]} · {o.primary_muscles.map((m) => MUSCLE_LABELS[m as MuscleGroup]).join(", ")}
                      {o.owner_id ? " · Custom" : ""}
                    </span>
                  </span>
                  {isSelected && <Check className="size-4 text-chalk" aria-hidden />}
                </button>
              </li>
            );
          })}
        </ul>
        <DialogFooter>
          <Button variant="ghost" onClick={() => close(false)}>Cancel</Button>
          <Button
            disabled={!selected.length}
            onClick={() => {
              const byId = new Map(options.map((o) => [o.id, o]));
              onAdd(selected.map((id) => byId.get(id)!).filter(Boolean));
              close(false);
            }}
          >
            Add {selected.length || ""} exercise{selected.length === 1 ? "" : "s"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

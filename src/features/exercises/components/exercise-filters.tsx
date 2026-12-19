"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, Star, UserRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ToggleChip } from "@/components/ui/toggle-chip";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  EQUIPMENT,
  EQUIPMENT_LABELS,
  MECHANICS,
  MECHANIC_LABELS,
  MUSCLE_GROUPS,
  MUSCLE_LABELS,
  MUSCLE_REGION_KEYS,
  MUSCLE_REGION_LABELS,
} from "@/lib/domain";
import { filtersToSearchParams, parseExerciseFilters, type ExerciseFilters } from "../filters";

function toggle<T>(list: T[], v: T) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

export function ExerciseFiltersBar({ filters, total }: { filters: ExerciseFilters; total: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(filters.q);
  const [open, setOpen] = useState(false);

  const apply = (patch: Partial<ExerciseFilters> | ((cur: ExerciseFilters) => Partial<ExerciseFilters>)) => {
    // Read the live URL rather than the render-time props, so a debounced search
    // never overwrites a filter chosen in the meantime.
    const current = parseExerciseFilters(Object.fromEntries(new URLSearchParams(window.location.search)));
    const sp = filtersToSearchParams({ ...current, ...(typeof patch === "function" ? patch(current) : patch) });
    start(() => router.replace(`${pathname}${sp.size ? `?${sp}` : ""}`, { scroll: false }));
  };

  // Debounced search.
  useEffect(() => {
    if (q === filters.q) return;
    const t = setTimeout(() => apply({ q }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const activeCount =
    filters.muscles.length + filters.equipment.length + filters.difficulty.length + (filters.mechanic ? 1 : 0);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-steel" aria-hidden />
          <Input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search exercises"
            aria-label="Search exercises"
            className="pl-10"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="exercise-filter-panel"
          className="h-11"
        >
          <SlidersHorizontal aria-hidden /> <span className="sr-only sm:not-sr-only">Filters</span>
          {activeCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-sm bg-chalk text-[11px] font-bold text-ink">
              {activeCount}
              <span className="sr-only"> active</span>
            </span>
          )}
        </Button>
      </div>

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Muscle group">
        <ToggleChip selected={filters.favorites} onToggle={() => apply((c) => ({ favorites: !c.favorites }))}>
          <Star className="size-3.5" aria-hidden /> Favorites
        </ToggleChip>
        <ToggleChip selected={filters.custom} onToggle={() => apply((c) => ({ custom: !c.custom }))}>
          <UserRound className="size-3.5" aria-hidden /> My exercises
        </ToggleChip>
        <span className="mx-1 w-px shrink-0 self-stretch bg-line" aria-hidden />
        {MUSCLE_REGION_KEYS.map((r) => (
          <ToggleChip key={r} selected={filters.regions.includes(r)} onToggle={() => apply((c) => ({ regions: toggle(c.regions, r) }))}>
            {MUSCLE_REGION_LABELS[r]}
          </ToggleChip>
        ))}
      </div>

      <div id="exercise-filter-panel" hidden={!open} className="space-y-5 rounded-lg border border-line bg-ink-1 p-4 sm:p-5">
        <FilterGroup label="Specific muscle">
          {MUSCLE_GROUPS.map((m) => (
            <ToggleChip key={m} selected={filters.muscles.includes(m)} onToggle={() => apply((c) => ({ muscles: toggle(c.muscles, m) }))}>
              {MUSCLE_LABELS[m]}
            </ToggleChip>
          ))}
        </FilterGroup>
        <FilterGroup label="Equipment">
          {EQUIPMENT.map((e) => (
            <ToggleChip key={e} selected={filters.equipment.includes(e)} onToggle={() => apply((c) => ({ equipment: toggle(c.equipment, e) }))}>
              {EQUIPMENT_LABELS[e]}
            </ToggleChip>
          ))}
        </FilterGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <FilterGroup label="Difficulty">
            {DIFFICULTIES.map((d) => (
              <ToggleChip key={d} selected={filters.difficulty.includes(d)} onToggle={() => apply((c) => ({ difficulty: toggle(c.difficulty, d) }))}>
                {DIFFICULTY_LABELS[d]}
              </ToggleChip>
            ))}
          </FilterGroup>
          <FilterGroup label="Category">
            {MECHANICS.map((m) => (
              <ToggleChip
                key={m}
                role="radio"
                selected={filters.mechanic === m}
                onToggle={() => apply((c) => ({ mechanic: c.mechanic === m ? null : m }))}
              >
                {MECHANIC_LABELS[m]}
              </ToggleChip>
            ))}
          </FilterGroup>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-steel" aria-live="polite">
        <span className={cn(pending && "opacity-60")}>
          {total} exercise{total === 1 ? "" : "s"}
        </span>
        {(activeCount > 0 || filters.regions.length > 0 || filters.q || filters.favorites || filters.custom) && (
          <button
            type="button"
            onClick={() => {
              setQ("");
              start(() => router.replace(pathname, { scroll: false }));
            }}
            className="inline-flex items-center gap-1 text-chalk-dim hover:text-chalk"
          >
            <X className="size-3.5" /> Clear all
          </button>
        )}
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="eyebrow mb-2.5">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

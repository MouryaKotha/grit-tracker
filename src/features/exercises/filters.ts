import { DIFFICULTIES, EQUIPMENT, MECHANICS, MUSCLE_GROUPS, MUSCLE_REGIONS, MUSCLE_REGION_KEYS } from "@/lib/domain";
import type { Difficulty, Equipment, Mechanic, MuscleGroup, MuscleRegion } from "@/lib/domain";

export type ExerciseFilters = {
  q: string;
  muscles: MuscleGroup[];
  regions: MuscleRegion[];
  equipment: Equipment[];
  difficulty: Difficulty[];
  mechanic: Mechanic | null;
  favorites: boolean;
  custom: boolean;
};

type Params = Record<string, string | string[] | undefined>;

const list = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v : (v ?? "").split(",")).map((s) => s.trim()).filter(Boolean);

function pick<T extends string>(values: string[], allowed: readonly T[]): T[] {
  return [...new Set(values)].filter((v): v is T => (allowed as readonly string[]).includes(v));
}

/** Parse and sanitise exercise library filters from URL search params. */
export function parseExerciseFilters(sp: Params): ExerciseFilters {
  const q = (typeof sp.q === "string" ? sp.q : "").trim().slice(0, 80);
  const mechanic = typeof sp.mechanic === "string" && (MECHANICS as readonly string[]).includes(sp.mechanic) ? (sp.mechanic as Mechanic) : null;
  return {
    q,
    muscles: pick(list(sp.muscle), MUSCLE_GROUPS),
    regions: pick(list(sp.region), MUSCLE_REGION_KEYS),
    equipment: pick(list(sp.equipment), EQUIPMENT),
    difficulty: pick(list(sp.difficulty), DIFFICULTIES),
    mechanic,
    favorites: sp.favorites === "1",
    custom: sp.custom === "1",
  };
}

/** Muscles to match: explicit muscles plus every muscle in the selected regions. */
export function expandMuscles(filters: Pick<ExerciseFilters, "muscles" | "regions">): MuscleGroup[] {
  const set = new Set<MuscleGroup>(filters.muscles);
  for (const r of filters.regions) for (const m of MUSCLE_REGIONS[r]) set.add(m);
  return [...set];
}

export function filtersToSearchParams(f: Partial<ExerciseFilters>): URLSearchParams {
  const sp = new URLSearchParams();
  if (f.q) sp.set("q", f.q);
  if (f.regions?.length) sp.set("region", f.regions.join(","));
  if (f.muscles?.length) sp.set("muscle", f.muscles.join(","));
  if (f.equipment?.length) sp.set("equipment", f.equipment.join(","));
  if (f.difficulty?.length) sp.set("difficulty", f.difficulty.join(","));
  if (f.mechanic) sp.set("mechanic", f.mechanic);
  if (f.favorites) sp.set("favorites", "1");
  if (f.custom) sp.set("custom", "1");
  return sp;
}

/** Escape LIKE wildcards in user input. */
export function escapeLike(input: string) {
  return input.replace(/[\\%_]/g, (c) => `\\${c}`);
}

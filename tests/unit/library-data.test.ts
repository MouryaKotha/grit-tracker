import { describe, expect, it } from "vitest";
import { EXERCISE_LIBRARY } from "@/features/exercises/data/library";
import { TEMPLATE_PLANS, TEMPLATE_ROUTINES } from "@/features/plans/data/templates";
import { DIFFICULTIES, EQUIPMENT, MECHANICS, MUSCLE_GROUPS } from "@/lib/domain";

describe("built-in exercise library", () => {
  it("has unique, valid slugs", () => {
    const slugs = EXERCISE_LIBRARY.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
  it("uses only known vocabulary and sane ranges", () => {
    for (const e of EXERCISE_LIBRARY) {
      expect(EQUIPMENT).toContain(e.equipment);
      expect(DIFFICULTIES).toContain(e.difficulty);
      expect(MECHANICS).toContain(e.mechanic);
      expect(e.primary.length).toBeGreaterThan(0);
      for (const m of [...e.primary, ...e.secondary]) expect(MUSCLE_GROUPS).toContain(m);
      expect(e.reps[1]).toBeGreaterThanOrEqual(e.reps[0]);
      expect(e.rest[1]).toBeGreaterThanOrEqual(e.rest[0]);
      expect(e.instructions.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("covers every required equipment category and both mechanics", () => {
    for (const eq of ["bodyweight", "dumbbell", "barbell", "cable", "machine"]) {
      expect(EXERCISE_LIBRARY.some((e) => e.equipment === eq)).toBe(true);
    }
    for (const m of MECHANICS) expect(EXERCISE_LIBRARY.some((e) => e.mechanic === m)).toBe(true);
  });
  it("copy contains no em dashes", () => {
    const text = JSON.stringify([EXERCISE_LIBRARY, TEMPLATE_PLANS, TEMPLATE_ROUTINES]);
    expect(text).not.toContain("—");
  });
});

describe("template plans", () => {
  const slugs = new Set(EXERCISE_LIBRARY.map((e) => e.slug));
  const routineKeys = new Set(TEMPLATE_ROUTINES.map((r) => r.key));
  it("routines reference existing exercises with valid prescriptions", () => {
    for (const r of TEMPLATE_ROUTINES) {
      expect(r.exercises.length).toBeGreaterThan(0);
      for (const [slug, sets, min, max, rest] of r.exercises) {
        expect(slugs, `${r.key} -> ${slug}`).toContain(slug);
        expect(sets).toBeGreaterThanOrEqual(1);
        expect(max).toBeGreaterThanOrEqual(min);
        expect(rest).toBeLessThanOrEqual(900);
      }
    }
  });
  it("plans reference existing routines and match their day counts", () => {
    for (const p of TEMPLATE_PLANS) {
      const entries = Object.entries(p.schedule);
      expect(entries.length).toBe(p.daysPerWeek);
      for (const [day, key] of entries) {
        expect(Number(day)).toBeGreaterThanOrEqual(1);
        expect(Number(day)).toBeLessThanOrEqual(7);
        expect(routineKeys).toContain(key);
      }
    }
  });
  it("includes every plan required by the Phase 1 brief", () => {
    const required = [
      "beginner-full-body-3",
      "beginner-upper-lower-4",
      "intermediate-upper-lower-4",
      "intermediate-ppl-5",
      "intermediate-ppl-6",
      "arnold-split-6",
    ];
    for (const s of required) expect(TEMPLATE_PLANS.map((p) => p.slug)).toContain(s);
    expect(TEMPLATE_PLANS.filter((p) => p.level === "advanced" && p.slug.startsWith("advanced")).length).toBeGreaterThanOrEqual(2);
  });
});

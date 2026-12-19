import { describe, expect, it } from "vitest";
import { signupSchema, resetPasswordSchema, loginSchema } from "@/features/auth/schemas";
import { profileSchema } from "@/features/profile/schema";
import { routineSchema, toRpcExercises } from "@/features/routines/schema";
import { customExerciseSchema, parseInstructions } from "@/features/exercises/schema";
import { expandMuscles, filtersToSearchParams, parseExerciseFilters, escapeLike } from "@/features/exercises/filters";

const validProfile = {
  displayName: "Sam",
  unitSystem: "metric",
  age: 29,
  heightCm: 178,
  weightKg: 81.5,
  fitnessGoal: "build_muscle",
  experienceLevel: "intermediate",
  trainingStyle: "hypertrophy",
  trainingDaysPerWeek: 4,
  sessionDurationMinutes: 60,
  activityLevel: "moderately_active",
  equipment: ["full_gym"],
  targetMuscles: ["back"],
  limitations: "",
} as const;

describe("auth schemas", () => {
  it("normalises email and enforces password rules", () => {
    expect(signupSchema.parse({ displayName: "A", email: " Sam@Example.COM ", password: "abcdefg1" }).email).toBe("sam@example.com");
    expect(signupSchema.safeParse({ displayName: "A", email: "a@b.co", password: "short1" }).success).toBe(false);
    expect(signupSchema.safeParse({ displayName: "A", email: "a@b.co", password: "allletters" }).success).toBe(false);
    expect(loginSchema.safeParse({ email: "nope", password: "x" }).success).toBe(false);
  });
  it("requires matching reset passwords", () => {
    const r = resetPasswordSchema.safeParse({ password: "abcdefg1", confirmPassword: "abcdefg2" });
    expect(r.success).toBe(false);
  });
});

describe("profile schema", () => {
  it("accepts a complete profile", () => {
    expect(profileSchema.safeParse(validProfile).success).toBe(true);
  });
  it("rejects out of range and missing values", () => {
    expect(profileSchema.safeParse({ ...validProfile, age: 9 }).success).toBe(false);
    expect(profileSchema.safeParse({ ...validProfile, heightCm: Number.NaN }).success).toBe(false);
    expect(profileSchema.safeParse({ ...validProfile, equipment: ["jetpack"] }).success).toBe(false);
    expect(profileSchema.safeParse({ ...validProfile, trainingDaysPerWeek: 8 }).success).toBe(false);
    expect(profileSchema.safeParse({ ...validProfile, limitations: "x".repeat(1001) }).success).toBe(false);
  });
});

describe("routine schema", () => {
  const ex = { exerciseId: "6b8f6c1e-2f0a-4d6f-9a52-1b2c3d4e5f60", sets: 3, repMin: 8, repMax: 12, restSeconds: 90, notes: "" };
  it("validates rep ranges and converts to RPC shape", () => {
    const parsed = routineSchema.parse({ name: " Push ", exercises: [ex] });
    expect(parsed.name).toBe("Push");
    expect(toRpcExercises(parsed)).toEqual([{ exercise_id: ex.exerciseId, sets: 3, rep_min: 8, rep_max: 12, rest_seconds: 90, notes: null }]);
    expect(routineSchema.safeParse({ name: "x", exercises: [{ ...ex, repMax: 5 }] }).success).toBe(false);
    expect(routineSchema.safeParse({ name: "", exercises: [] }).success).toBe(false);
    expect(routineSchema.safeParse({ name: "x", exercises: [{ ...ex, exerciseId: "nope" }] }).success).toBe(false);
  });
});

describe("custom exercise schema", () => {
  it("parses instructions one per line", () => {
    expect(parseInstructions("1. Brace\n\n- Pull\n  Lower slowly  ")).toEqual(["Brace", "Pull", "Lower slowly"]);
  });
  it("requires a primary muscle", () => {
    const base = { name: "Move", primaryMuscles: [], secondaryMuscles: [], equipment: "band", difficulty: "beginner", mechanic: "isolation", repRangeMin: 8, repRangeMax: 12, restSecondsMin: 30, restSecondsMax: 60 };
    expect(customExerciseSchema.safeParse(base).success).toBe(false);
    expect(customExerciseSchema.safeParse({ ...base, primaryMuscles: ["chest"] }).success).toBe(true);
  });
});

describe("exercise filters", () => {
  it("parses, sanitises and round-trips search params", () => {
    const f = parseExerciseFilters({ q: " squat ", region: "legs,bogus", equipment: "barbell", difficulty: "beginner,expert", mechanic: "compound", favorites: "1" });
    expect(f).toMatchObject({ q: "squat", regions: ["legs"], equipment: ["barbell"], difficulty: ["beginner"], mechanic: "compound", favorites: true, custom: false });
    expect(parseExerciseFilters(Object.fromEntries(filtersToSearchParams(f)))).toEqual(f);
  });
  it("expands regions into muscles", () => {
    expect(expandMuscles({ muscles: ["chest"], regions: ["arms"] }).sort()).toEqual(["biceps", "chest", "forearms", "triceps"]);
  });
  it("escapes LIKE wildcards", () => {
    expect(escapeLike("100%_x")).toBe("100\\%\\_x");
  });
});

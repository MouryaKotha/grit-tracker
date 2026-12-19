import { describe, expect, it } from "vitest";
import { bodyweightTrend, computeConsistency, isoWeekdayInTz, localDate, summarizeSession, weekStartInTz } from "./metrics";

const w = (week_start: string, workouts: number) => ({ week_start, workouts, sets: 0, volume_kg: 0 });

describe("dashboard metrics", () => {
  it("computes weekday and week start in a timezone", () => {
    // 2026-12-20 03:00 UTC is still Saturday the 19th in New York.
    const d = new Date("2026-12-20T03:00:00Z");
    expect(isoWeekdayInTz(d, "UTC")).toBe(7);
    expect(isoWeekdayInTz(d, "America/New_York")).toBe(6);
    expect(localDate(d, "America/New_York")).toBe("2026-12-19");
    expect(weekStartInTz(d, "America/New_York")).toBe("2026-12-14");
    expect(weekStartInTz(d, "UTC")).toBe("2026-12-14");
    expect(isoWeekdayInTz(d, "Not/AZone")).toBe(7);
  });

  it("counts streaks without penalising the current week", () => {
    const weeks = [w("2026-11-23", 1), w("2026-11-30", 3), w("2026-12-07", 4), w("2026-12-14", 1)];
    const c = computeConsistency(weeks, 3);
    expect(c.streak).toBe(2);
    expect(c.thisWeek).toBe(1);
    expect(c.weeksHit).toBe(2);
    expect(c.weeksCounted).toBe(3);
  });

  it("includes the current week once the target is hit", () => {
    const c = computeConsistency([w("2026-12-07", 3), w("2026-12-14", 3)], 3);
    expect(c.streak).toBe(2);
    expect(c.rate).toBe(1);
  });

  it("handles no data", () => {
    const c = computeConsistency([], 4);
    expect(c).toMatchObject({ streak: 0, weeksCounted: 0, rate: 0, thisWeek: 0 });
  });

  it("summarises a session from completed sets only", () => {
    const s = summarizeSession({
      id: "1",
      name: "Push",
      started_at: "2026-12-19T10:00:00Z",
      completed_at: "2026-12-19T11:00:00Z",
      workout_sets: [
        { weight_kg: "100", reps: 5, completed: true },
        { weight_kg: 50, reps: 10, completed: true },
        { weight_kg: 200, reps: 1, completed: false },
      ],
    });
    expect(s.sets).toBe(2);
    expect(s.volumeKg).toBe(1000);
    expect(s.durationMs).toBe(3600_000);
  });

  it("computes bodyweight change", () => {
    expect(bodyweightTrend([{ logged_on: "2026-12-01", weight_kg: 80 }])).toBeNull();
    expect(bodyweightTrend([{ logged_on: "2026-12-10", weight_kg: 79 }, { logged_on: "2026-12-01", weight_kg: 80.5 }])?.change).toBeCloseTo(-1.5);
  });
});

/**
 * Pure dashboard calculations. No I/O: everything here is unit tested.
 */

/** ISO weekday (1 = Monday ... 7 = Sunday) of `date` in the given IANA timezone. */
export function isoWeekdayInTz(date: Date, timeZone: string): number {
  const short = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: safeTz(timeZone) }).format(date);
  return ({ Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 } as Record<string, number>)[short] ?? 1;
}

/** Calendar date (YYYY-MM-DD) of `date` in the timezone. */
export function localDate(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: safeTz(timeZone), year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

export function safeTz(tz: string | null | undefined): string {
  if (!tz) return "UTC";
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return tz;
  } catch {
    return "UTC";
  }
}

/** Start of the ISO week (Monday) containing `date`, in the timezone, as YYYY-MM-DD. */
export function weekStartInTz(date: Date, timeZone: string): string {
  const day = isoWeekdayInTz(date, timeZone);
  const [y, m, d] = localDate(date, timeZone).split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d - (day - 1)));
  return utc.toISOString().slice(0, 10);
}

export type WeekSummary = { week_start: string; workouts: number; sets: number; volume_kg: number };

export type Consistency = {
  target: number;
  weeksHit: number;
  weeksCounted: number;
  streak: number;
  thisWeek: number;
  rate: number;
};

/**
 * Consistency against a weekly target. The current week counts toward the
 * streak only once it has hit the target, so an in-progress week never breaks it.
 */
export function computeConsistency(weeks: WeekSummary[], target: number): Consistency {
  const t = Math.max(1, target);
  const sorted = [...weeks].sort((a, b) => a.week_start.localeCompare(b.week_start));
  const current = sorted.at(-1);
  const past = sorted.slice(0, -1);
  const thisWeek = current?.workouts ?? 0;

  let streak = 0;
  if (current && current.workouts >= t) streak++;
  for (let i = past.length - 1; i >= 0; i--) {
    if (past[i].workouts >= t) streak++;
    else break;
  }
  const weeksHit = past.filter((w) => w.workouts >= t).length + (thisWeek >= t ? 1 : 0);
  const weeksCounted = past.length + (thisWeek >= t ? 1 : 0);
  return { target: t, weeksHit, weeksCounted, streak, thisWeek, rate: weeksCounted ? weeksHit / weeksCounted : 0 };
}

export type SessionWithSets = {
  id: string;
  name: string;
  started_at: string;
  completed_at: string | null;
  workout_sets: { weight_kg: number | string | null; reps: number | null; completed: boolean }[];
};

export function summarizeSession(s: SessionWithSets) {
  const done = s.workout_sets.filter((x) => x.completed);
  return {
    id: s.id,
    name: s.name,
    startedAt: s.started_at,
    durationMs: s.completed_at ? new Date(s.completed_at).getTime() - new Date(s.started_at).getTime() : 0,
    sets: done.length,
    volumeKg: done.reduce((v, x) => v + Number(x.weight_kg ?? 0) * (x.reps ?? 0), 0),
  };
}

/** Change between the first and last entry of a bodyweight series. */
export function bodyweightTrend(entries: { logged_on: string; weight_kg: number }[]) {
  if (entries.length < 2) return null;
  const sorted = [...entries].sort((a, b) => a.logged_on.localeCompare(b.logged_on));
  const first = sorted[0];
  const last = sorted.at(-1)!;
  return { change: last.weight_kg - first.weight_kg, from: first.logged_on, to: last.logged_on };
}

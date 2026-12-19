import type { Metadata } from "next";
import Link from "next/link";
import { CalendarRange, Dumbbell, History, Medal, Moon, Play, Scale, TrendingUp, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { FormNotice } from "@/components/ui/field";
import { requireOnboardedViewer } from "@/lib/auth/session";
import { getDashboardData } from "@/features/dashboard/queries";
import { bodyweightTrend, localDate } from "@/features/dashboard/metrics";
import { VolumeChart, BodyweightChart } from "@/features/dashboard/components/charts";
import { BodyweightForm } from "@/features/dashboard/components/bodyweight-form";
import { StartWorkoutButton } from "@/features/workouts/components/start-workout-button";
import { WeekStrip } from "@/features/plans/components/week-strip";
import { AdoptPlanButton } from "@/features/plans/components/adopt-plan-button";
import { listTemplatePlans } from "@/features/plans/queries";
import { recommendPlan } from "@/features/plans/recommend";
import { displayWeight, formatWeight, weightUnit } from "@/lib/units";
import { formatDuration, formatRange, plural } from "@/lib/utils";
import type { UnitSystem } from "@/lib/domain";

export const metadata: Metadata = { title: "Today" };

function greeting(tz: string) {
  const hour = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: tz }).format(new Date()));
  return hour < 5 ? "Late session" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export default async function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  const viewer = await requireOnboardedViewer();
  const [data, sp] = await Promise.all([getDashboardData(viewer), searchParams]);
  const unit = viewer.preferences.unit_system as UnitSystem;
  const wu = weightUnit(unit);
  const name = viewer.profile.display_name?.split(" ")[0] ?? "";
  const thisWeek = data.weeks.at(-1);
  const dateLabel = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: data.tz }).format(new Date());

  let recommendation: { id: string; name: string; summary: string | null; reason: string } | null = null;
  if (!data.plan) {
    const rec = recommendPlan({
      trainingDaysPerWeek: viewer.profile.training_days_per_week,
      experienceLevel: viewer.profile.experience_level,
      fitnessGoal: viewer.profile.fitness_goal,
      trainingStyle: viewer.profile.training_style,
    });
    const t = (await listTemplatePlans()).find((p) => p.slug === rec.slug);
    if (t) recommendation = { id: t.id, name: t.name, summary: t.summary, reason: rec.reason };
  }

  const notice =
    sp.welcome === "1"
      ? "Your profile is set up. Pick a plan to schedule your week."
      : typeof sp.finished === "string"
        ? "Workout saved."
        : sp.password === "updated"
          ? "Your password has been updated."
          : null;

  const bwTrend = bodyweightTrend(data.bodyweight);
  const latestBw = data.bodyweight.at(-1);
  const routine = data.todayRoutine;
  const routineExercises = routine ? [...routine.routine_exercises].sort((a, b) => a.position - b.position) : [];

  return (
    <div className="space-y-4">
      <header className="mb-6">
        <p className="eyebrow mb-2.5">{dateLabel}</p>
        <h1 className="display text-[clamp(2.75rem,7vw,4.5rem)]">
          {greeting(data.tz)}
          {name ? `, ${name}` : ""}
        </h1>
      </header>

      {notice && <FormNotice message={notice} />}

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2" data-testid="today-card">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="eyebrow">Today&apos;s workout</CardTitle>
            {data.active && <Badge variant="signal">In progress</Badge>}
            {!data.active && data.doneToday && <Badge variant="solid">Done</Badge>}
          </CardHeader>
          <CardContent>
            {data.active ? (
              <div className="space-y-4">
                <div>
                  <p className="display text-4xl">{data.active.name}</p>
                  <p className="mt-2 text-sm text-steel tabular">
                    {data.active.done} of {plural(data.active.total, "set")} done · started{" "}
                    {new Date(data.active.startedAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: data.tz })}
                  </p>
                </div>
                <Link href={`/workout/${data.active.id}`} className={buttonVariants({ variant: "signal", size: "lg" })}>
                  <Play className="fill-current" /> Resume workout
                </Link>
              </div>
            ) : routine ? (
              <div className="space-y-5">
                <div>
                  <p className="display text-4xl">{routine.name}</p>
                  <p className="mt-2 text-sm text-steel">
                    {plural(routineExercises.length, "exercise")} · {plural(routineExercises.reduce((n, e) => n + e.sets, 0), "set")}
                    {data.plan ? ` · ${data.plan.name}` : ""}
                  </p>
                </div>
                <ol className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                  {routineExercises.slice(0, 8).map((e, i) => (
                    <li key={i} className="flex justify-between gap-3 border-b border-line py-1.5">
                      <span className="truncate text-chalk-dim">{e.exercises?.name}</span>
                      <span className="shrink-0 text-steel tabular">
                        {e.sets} × {formatRange(e.rep_min, e.rep_max)}
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap gap-2">
                  <StartWorkoutButton routineId={routine.id} planId={data.plan?.id} size="lg" label={data.doneToday ? "Train again" : "Start workout"} />
                  <Link href={`/routines/${routine.id}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
                    View routine
                  </Link>
                </div>
              </div>
            ) : data.plan ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex size-12 items-center justify-center rounded-md bg-ink-2">
                  <Moon className="size-5" aria-hidden />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold">Rest day</p>
                  <p className="text-sm text-steel">Nothing scheduled today in {data.plan.name}.</p>
                </div>
                <StartWorkoutButton variant="outline" label="Train anyway" />
              </div>
            ) : recommendation ? (
              <div className="space-y-4">
                <Badge variant="solid">Recommended for you</Badge>
                <div>
                  <p className="display text-4xl">{recommendation.name}</p>
                  <p className="mt-2 text-sm text-steel">{recommendation.summary}</p>
                  <p className="mt-2 text-sm text-chalk-dim">{recommendation.reason}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <AdoptPlanButton templateId={recommendation.id} size="lg" />
                  <Link href="/plans" className={buttonVariants({ variant: "outline", size: "lg" })}>
                    See all plans
                  </Link>
                </div>
              </div>
            ) : (
              <EmptyState
                icon={CalendarRange}
                title="No active plan"
                action={
                  <Link href="/plans" className={buttonVariants()}>
                    Choose a plan
                  </Link>
                }
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="eyebrow">Quick start</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-steel">Log a session that is not on the schedule. Add exercises as you go.</p>
            <StartWorkoutButton variant="outline" className="w-full" label="Empty workout" />
            <Link href="/routines" className={buttonVariants({ variant: "ghost", className: "w-full" })}>
              <Dumbbell /> Start from a routine
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="eyebrow">Current plan</CardTitle>
            {data.plan && (
              <Link href={`/plans/${data.plan.id}`} className="text-sm text-chalk-dim hover:text-chalk">
                Edit plan
              </Link>
            )}
          </CardHeader>
          <CardContent>
            {data.plan ? (
              <>
                <p className="mb-4 text-lg font-semibold">{data.plan.name}</p>
                <WeekStrip
                  days={data.plan.plan_days.map((d) => ({ weekday: d.weekday, name: d.routines?.name ?? null }))}
                  today={data.todayWeekday}
                  completedWeekdays={data.completedWeekdays}
                />
              </>
            ) : (
              <p className="text-sm text-steel">
                No active plan.{" "}
                <Link href="/plans" className="text-chalk underline underline-offset-4">
                  Pick one
                </Link>{" "}
                to see your week here.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="eyebrow">This week</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <Stat label="Workouts" value={`${data.consistency.thisWeek}/${data.consistency.target}`} />
              <Stat label="Week streak" value={String(data.consistency.streak)} />
              <Stat label="Sets" value={String(thisWeek?.sets ?? 0)} />
              <Stat label={`Volume (${wu})`} value={Math.round(displayWeight(thisWeek?.volume_kg ?? 0, unit, 0) ?? 0).toLocaleString("en-US")} />
            </dl>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="eyebrow flex items-center gap-2">
              <TrendingUp className="size-3.5" /> Training volume, last 8 weeks
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.weeks.some((w) => w.volume_kg > 0) ? (
              <>
                <VolumeChart
                  unit={wu}
                  data={data.weeks.map((w) => ({ label: shortDate(w.week_start), value: Math.round(displayWeight(w.volume_kg, unit, 0) ?? 0) }))}
                />
                <table className="sr-only">
                  <caption>Weekly training volume in {wu}</caption>
                  <thead>
                    <tr>
                      <th>Week starting</th>
                      <th>Workouts</th>
                      <th>Volume</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.weeks.map((w) => (
                      <tr key={w.week_start}>
                        <td>{w.week_start}</td>
                        <td>{w.workouts}</td>
                        <td>{Math.round(displayWeight(w.volume_kg, unit, 0) ?? 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <p className="py-10 text-center text-sm text-steel">Volume (weight × reps of completed sets) appears here after your first workout.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="eyebrow">Consistency</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="display text-5xl tabular">{data.consistency.weeksCounted ? `${Math.round(data.consistency.rate * 100)}%` : "–"}</p>
              <p className="mt-1 text-sm text-steel">of weeks with {data.consistency.target} or more workouts</p>
            </div>
            <ol className="flex gap-1" aria-label="Workouts per week, oldest first">
              {data.weeks.map((w) => (
                <li key={w.week_start} className="flex h-10 flex-1 items-end rounded-sm bg-ink-2" aria-label={`Week of ${w.week_start}: ${plural(w.workouts, "workout")}`}>
                  <span
                    className={w.workouts >= data.consistency.target ? "w-full rounded-sm bg-chalk" : "w-full rounded-sm bg-steel-dim"}
                    style={{ height: `${Math.min(100, (w.workouts / data.consistency.target) * 100)}%` }}
                  />
                </li>
              ))}
            </ol>
            <p className="text-xs text-steel">Each bar is one week. Full bars hit your target.</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="eyebrow flex items-center gap-2">
              <Medal className="size-3.5" /> Personal records
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.prs.length ? (
              <ul className="divide-y divide-line">
                {data.prs.map((p) => (
                  <li key={p.exercise_id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{p.exercise_name}</p>
                      <p className="text-xs text-steel tabular">
                        Best set {formatWeight(p.best_weight_kg, unit)} × {p.best_weight_reps}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="tabular font-semibold">{formatWeight(p.best_e1rm_kg, unit)}</p>
                      <p className="text-[11px] text-steel">est. 1RM</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-6 text-sm text-steel">Records are calculated from your completed sets. Log a weighted set to see your first one.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-start justify-between">
            <CardTitle className="eyebrow flex items-center gap-2">
              <Scale className="size-3.5" /> Bodyweight
            </CardTitle>
            {latestBw && (
              <div className="text-right">
                <p className="tabular font-semibold">{formatWeight(latestBw.weight_kg, unit)}</p>
                {bwTrend && (
                  <p className="text-xs text-steel tabular">
                    {bwTrend.change >= 0 ? "+" : ""}
                    {displayWeight(bwTrend.change, unit)} {wu} since {shortDate(bwTrend.from)}
                  </p>
                )}
              </div>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {data.bodyweight.length >= 2 ? (
              <BodyweightChart unit={wu} data={data.bodyweight.map((b) => ({ label: shortDate(b.logged_on), value: displayWeight(b.weight_kg, unit) ?? 0 }))} />
            ) : (
              <p className="py-6 text-sm text-steel">Log your weight on a few different days to see a trend line.</p>
            )}
            <BodyweightForm unit={unit} today={localDate(new Date(), data.tz)} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="eyebrow flex items-center gap-2">
            <History className="size-3.5" /> Workout history
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.history.length ? (
            <ul className="divide-y divide-line">
              {data.history.map((s) => (
                <li key={s.id}>
                  <Link href={`/workout/${s.id}`} className="-mx-2 flex items-center gap-4 rounded-md px-2 py-3 hover:bg-ink-2">
                    <CheckCircle2 className="size-4 shrink-0 text-steel" aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{s.name}</p>
                      <p className="text-xs text-steel">
                        {new Date(s.startedAt).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: data.tz })} ·{" "}
                        {formatDuration(s.durationMs)}
                      </p>
                    </div>
                    <div className="text-right text-sm tabular">
                      <p>{plural(s.sets, "set")}</p>
                      <p className="text-xs text-steel">{formatWeight(s.volumeKg, unit, 0)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-sm text-steel">Finished workouts show up here.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-steel">{label}</dt>
      <dd className="display text-3xl tabular">{value}</dd>
    </div>
  );
}

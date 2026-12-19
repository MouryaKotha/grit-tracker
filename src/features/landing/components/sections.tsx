import Link from "next/link";
import { ArrowRight, CalendarRange, Check, Dumbbell, LineChart, ListChecks, ShieldCheck, Timer } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { MuscleMap } from "@/features/exercises/components/muscle-map";
import { EXERCISE_LIBRARY } from "@/features/exercises/data/library";
import { TEMPLATE_PLANS } from "@/features/plans/data/templates";
import { MUSCLE_LABELS, type MuscleGroup } from "@/lib/domain";
import { formatRest } from "@/lib/utils";
import { AnalyticsPreviewChart } from "./analytics-preview-chart";

const FEATURES = [
  { icon: CalendarRange, title: "Structured plans", body: `${TEMPLATE_PLANS.length} templates from beginner full body to advanced splits. Adopt one and it becomes your own editable copy.` },
  { icon: ListChecks, title: "Routine builder", body: "Add, reorder and configure exercises with sets, rep ranges, rest and notes. Duplicate a routine to make a variation." },
  { icon: Timer, title: "Fast set logging", body: "Previous performance beside every set, one tap to complete, and a rest timer that survives a locked phone." },
  { icon: Dumbbell, title: "Exercise library", body: `${EXERCISE_LIBRARY.length} exercises with step by step technique, target muscles, rep and rest guidance. Add your own.` },
  { icon: LineChart, title: "Progress you can trust", body: "Volume, consistency, records and bodyweight are calculated from your logged sets. Nothing is estimated for you." },
  { icon: ShieldCheck, title: "Private by default", body: "Row level security in the database means your profile, routines and history are readable by your account only." },
];

export function FeatureGrid() {
  return (
    <section id="features" className="border-t border-line bg-ink-1" aria-labelledby="features-heading">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <p className="eyebrow mb-4">What is inside</p>
        <h2 id="features-heading" className="display mb-16 max-w-3xl text-[clamp(2.75rem,6vw,5rem)]">
          Everything between the plan and the PR.
        </h2>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="bg-ink-1 p-7">
              <Icon className="mb-6 size-6 text-chalk" aria-hidden strokeWidth={1.75} />
              <h3 className="mb-2 text-lg font-semibold">{title}</h3>
              <p className="text-[15px] leading-relaxed text-steel">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PREVIEW_SETS = [
  { n: 1, prev: "100 × 5", w: "102.5", r: "5", done: true },
  { n: 2, prev: "100 × 5", w: "102.5", r: "5", done: true },
  { n: 3, prev: "100 × 5", w: "102.5", r: "4", done: true },
  { n: 4, prev: "100 × 4", w: "102.5", r: "", done: false },
];

export function TrackingPreview() {
  return (
    <section id="tracking" className="border-t border-line" aria-labelledby="tracking-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <div>
          <p className="eyebrow mb-4">Workout tracking</p>
          <h2 id="tracking-heading" className="display mb-6 text-[clamp(2.75rem,6vw,5rem)]">Built for the gym floor.</h2>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-steel">
            Big targets, numbers you can read between sets, and nothing to set up mid-session. Your sets are saved as
            you complete them, so a dropped signal never costs you a workout.
          </p>
          <ul className="space-y-3 text-[15px] text-chalk-dim">
            {["Last session's numbers next to each set", "Untouched reps fill from your target in one tap", "Resume an unfinished workout from any device"].map((t) => (
              <li key={t} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-chalk" aria-hidden />{t}</li>
            ))}
          </ul>
        </div>

        <figure className="mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-xl border border-line-strong bg-ink-1 shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="eyebrow text-signal">Live workout</p>
                <p className="display text-3xl">Lower Strength</p>
              </div>
              <div className="text-right">
                <p className="eyebrow">Elapsed</p>
                <p className="tabular text-lg font-semibold">38:12</p>
              </div>
            </div>
            <div className="p-5">
              <p className="mb-1 font-semibold">Barbell Back Squat</p>
              <p className="mb-4 text-xs text-steel">Target 4–6 reps · 210s rest</p>
              <div className="mb-2 grid grid-cols-[2rem_1fr_1fr_1fr_2.5rem] gap-2 text-[10px] uppercase tracking-wider text-steel-dim">
                <span>Set</span><span>Previous</span><span>kg</span><span>Reps</span><span />
              </div>
              <ul className="space-y-1.5">
                {PREVIEW_SETS.map((s) => (
                  <li key={s.n} className={`grid grid-cols-[2rem_1fr_1fr_1fr_2.5rem] items-center gap-2 rounded-md ${s.done ? "bg-ink-2" : ""}`}>
                    <span className="display text-center text-lg text-steel">{s.n}</span>
                    <span className="text-xs text-steel tabular">{s.prev}</span>
                    <span className="flex h-9 items-center justify-center rounded-md border border-line-strong text-sm tabular">{s.w}</span>
                    <span className="flex h-9 items-center justify-center rounded-md border border-line-strong text-sm tabular text-steel-dim">{s.r || "6"}</span>
                    <span className={`flex size-9 items-center justify-center rounded-md border ${s.done ? "border-chalk bg-chalk text-ink" : "border-line-strong text-steel"}`}>
                      <Check className="size-4" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mx-5 mb-5 flex items-center justify-between rounded-lg border border-line-strong bg-ink-2 px-4 py-3">
              <div>
                <p className="eyebrow">Rest</p>
                <p className="display text-3xl tabular">2:41</p>
              </div>
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-ink-3"><div className="h-full w-1/4 bg-chalk" /></div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs text-steel">Interface preview with example numbers</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function AnalyticsPreview() {
  return (
    <section id="analytics" className="border-t border-line bg-ink-1" aria-labelledby="analytics-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-32">
        <div className="lg:order-2">
          <p className="eyebrow mb-4">Training analytics</p>
          <h2 id="analytics-heading" className="display mb-6 text-[clamp(2.75rem,6vw,5rem)]">See the work add up.</h2>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-steel">
            Your dashboard sums the weight you moved each week, tracks how often you hit your planned sessions and keeps
            your best set and estimated one rep max for every lift.
          </p>
          <dl className="grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
            <div><dt className="text-steel">Volume</dt><dd className="mt-1 text-chalk-dim">kg × reps per week</dd></div>
            <div><dt className="text-steel">Consistency</dt><dd className="mt-1 text-chalk-dim">weeks on target</dd></div>
            <div><dt className="text-steel">Records</dt><dd className="mt-1 text-chalk-dim">Epley e1RM</dd></div>
          </dl>
        </div>
        <figure className="lg:order-1">
          <div className="rounded-xl border border-line-strong bg-ink p-5 sm:p-6">
            <div className="mb-4 flex items-baseline justify-between">
              <p className="eyebrow">Training volume, 8 weeks</p>
              <Badge variant="outline">Example data</Badge>
            </div>
            <AnalyticsPreviewChart />
          </div>
          <figcaption className="mt-3 text-center text-xs text-steel">Chart preview with example numbers</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ExercisePreview() {
  const ex = EXERCISE_LIBRARY.find((e) => e.slug === "back-squat")!;
  return (
    <section id="library" className="border-t border-line" aria-labelledby="library-heading">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <p className="eyebrow mb-4">Exercise library</p>
        <h2 id="library-heading" className="display mb-14 max-w-3xl text-[clamp(2.75rem,6vw,5rem)]">Know exactly what to do.</h2>
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.2fr_1fr]">
          <div className="bg-ink-1 p-6 sm:p-10">
            <div className="mb-4 flex gap-1.5"><Badge>Barbell</Badge><Badge variant="outline">Compound</Badge></div>
            <h3 className="display mb-2 text-5xl">{ex.name}</h3>
            <p className="mb-8 text-steel">{ex.description}</p>
            <ol className="space-y-4">
              {ex.instructions.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="display flex size-9 shrink-0 items-center justify-center rounded-md border border-line-strong text-lg">{i + 1}</span>
                  <p className="pt-1.5 text-[15px] leading-relaxed text-chalk-dim">{step}</p>
                </li>
              ))}
            </ol>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
              <div><dt className="text-steel">Rep range</dt><dd className="mt-1 text-lg font-semibold tabular">{ex.reps[0]}–{ex.reps[1]}</dd></div>
              <div><dt className="text-steel">Rest</dt><dd className="mt-1 text-lg font-semibold tabular">{formatRest(ex.rest[0])} to {formatRest(ex.rest[1])}</dd></div>
            </dl>
          </div>
          <div className="flex flex-col items-center justify-center gap-6 bg-ink-1 p-6 sm:p-10">
            <MuscleMap primary={ex.primary} secondary={ex.secondary} />
            <p className="text-center text-sm text-steel">
              Primary: {ex.primary.map((m) => MUSCLE_LABELS[m as MuscleGroup]).join(", ")}
              <br />
              Secondary: {ex.secondary.map((m) => MUSCLE_LABELS[m as MuscleGroup]).join(", ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="border-t border-line bg-chalk text-ink" aria-labelledby="cta-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 py-24 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <h2 id="cta-heading" className="display max-w-3xl text-[clamp(3rem,8vw,6.5rem)]">Your next session starts here.</h2>
        <Link
          href={signedIn ? "/dashboard" : "/signup"}
          className="inline-flex h-14 items-center gap-2 rounded-md bg-ink px-8 text-base font-semibold text-chalk transition-colors hover:bg-ink-3"
        >
          {signedIn ? "Open dashboard" : "Create your account"} <ArrowRight className="size-5" />
        </Link>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <Logo />
          <p className="eyebrow">Train Hard. Track Every Rep. Build Strength.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-steel">
          <a href="#features" className="hover:text-chalk">Features</a>
          <Link href="/login" className="hover:text-chalk">Sign in</Link>
          <Link href="/signup" className="hover:text-chalk">Create account</Link>
        </nav>
        <p className="text-xs text-steel-dim">© {new Date().getFullYear()} GRIT</p>
      </div>
    </footer>
  );
}


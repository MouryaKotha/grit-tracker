import { cn } from "@/lib/utils";
import { MUSCLE_LABELS, type MuscleGroup } from "@/lib/domain";

/**
 * Original, geometric front and back body diagrams. Each shape is tagged with
 * the muscle group it represents; primary muscles render in chalk, secondary
 * in steel. Pure SVG, no external artwork.
 */

type Shape = { m: MuscleGroup | null; d: string };

// Front view, viewBox 0 0 120 240
const FRONT: Shape[] = [
  { m: null, d: "M60 6a13 15 0 1 1 0 30a13 15 0 1 1 0-30z" }, // head
  { m: "traps", d: "M48 38l12 4l12-4l6 8l-18 3l-18-3z" },
  { m: "front_delts", d: "M34 50c4-6 10-7 14-5l-2 14c-5 2-10 1-14-2z" },
  { m: "front_delts", d: "M86 50c-4-6-10-7-14-5l2 14c5 2 10 1 14-2z" },
  { m: "side_delts", d: "M30 54c1-4 3-6 5-7l-2 13c-2 0-3-2-3-6z" },
  { m: "side_delts", d: "M90 54c-1-4-3-6-5-7l2 13c2 0 3-2 3-6z" },
  { m: "chest", d: "M49 49l10 2v22c-6 2-12 1-15-3l1-14z" },
  { m: "chest", d: "M71 49l-10 2v22c6 2 12 1 15-3l-1-14z" },
  { m: "biceps", d: "M31 64c3 2 8 3 12 1l-2 22c-3 2-7 2-10 0z" },
  { m: "biceps", d: "M89 64c-3 2-8 3-12 1l2 22c3 2 7 2 10 0z" },
  { m: "forearms", d: "M30 90c3 2 8 2 11 0l-3 30c-2 1-5 1-7 0z" },
  { m: "forearms", d: "M90 90c-3 2-8 2-11 0l3 30c2 1 5 1 7 0z" },
  { m: "abs", d: "M52 76h7v10h-7zM61 76h7v10h-7zM52 88h7v10h-7zM61 88h7v10h-7zM53 100h6v12h-6zM61 100h6v12h-6z" },
  { m: "obliques", d: "M45 76l5 1l1 34l-6-4z" },
  { m: "obliques", d: "M75 76l-5 1l-1 34l6-4z" },
  { m: "quads", d: "M45 120c4-3 9-3 13 0l-1 46c-4 3-9 3-12 0z" },
  { m: "quads", d: "M75 120c-4-3-9-3-13 0l1 46c4 3 9 3 12 0z" },
  { m: "adductors", d: "M58 122l2 2v30l-3 4z" },
  { m: "adductors", d: "M62 122l-2 2v30l3 4z" },
  { m: "calves", d: "M46 176c3-2 8-2 10 0l-1 40c-2 2-6 2-8 0z" },
  { m: "calves", d: "M74 176c-3-2-8-2-10 0l1 40c2 2 6 2 8 0z" },
];

// Back view, viewBox 0 0 120 240
const BACK: Shape[] = [
  { m: null, d: "M60 6a13 15 0 1 1 0 30a13 15 0 1 1 0-30z" },
  { m: "traps", d: "M60 38l16 8l-6 14l-10 8l-10-8l-6-14z" },
  { m: "rear_delts", d: "M33 50c4-5 10-6 13-4l-1 12c-5 2-9 1-13-2z" },
  { m: "rear_delts", d: "M87 50c-4-5-10-6-13-4l1 12c5 2 9 1 13-2z" },
  { m: "upper_back", d: "M47 56l12 13v10l-11-6z" },
  { m: "upper_back", d: "M73 56l-12 13v10l11-6z" },
  { m: "lats", d: "M45 74l14 8v14l-10 6l-5-12z" },
  { m: "lats", d: "M75 74l-14 8v14l10 6l5-12z" },
  { m: "lower_back", d: "M53 98h6v16h-7z" },
  { m: "lower_back", d: "M67 98h-6v16h7z" },
  { m: "triceps", d: "M31 62c3 2 8 3 12 1l-1 24c-3 2-8 2-11 0z" },
  { m: "triceps", d: "M89 62c-3 2-8 3-12 1l1 24c3 2 8 2 11 0z" },
  { m: "forearms", d: "M30 90c3 2 8 2 11 0l-3 30c-2 1-5 1-7 0z" },
  { m: "forearms", d: "M90 90c-3 2-8 2-11 0l3 30c2 1 5 1 7 0z" },
  { m: "glutes", d: "M46 116c4-2 10-2 13 0v18c-5 3-10 2-13-1z" },
  { m: "glutes", d: "M74 116c-4-2-10-2-13 0v18c5 3 10 2 13-1z" },
  { m: "hamstrings", d: "M46 138c4 2 9 2 12 0l-1 32c-3 2-8 2-11 0z" },
  { m: "hamstrings", d: "M74 138c-4 2-9 2-12 0l1 32c3 2 8 2 11 0z" },
  { m: "calves", d: "M46 176c3-2 8-2 11 0l-2 26c-2 2-6 2-8 0z" },
  { m: "calves", d: "M74 176c-3-2-8-2-11 0l2 26c2 2 6 2 8 0z" },
];

const OUTLINE_FRONT = "M47 38c-8 2-15 6-18 14c-3 10-3 36-2 70l4 2l4-34l2 2l1 22c0 8 0 20 3 30l2 50l2 50h10l2-90l3-20l3 20l2 90h10l2-50l2-50c3-10 3-22 3-30l1-22l2-2l4 34l4-2c1-34 1-60-2-70c-3-8-10-12-18-14z";

function Figure({
  shapes,
  primary,
  secondary,
  label,
}: {
  shapes: Shape[];
  primary: Set<string>;
  secondary: Set<string>;
  label: string;
}) {
  return (
    <figure className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 120 240" className="h-56 w-auto sm:h-64" role="img" aria-label={label}>
        <path d={OUTLINE_FRONT} fill="var(--ink-2)" stroke="var(--line-strong)" strokeWidth="0.75" />
        {shapes.map((s, i) => {
          const fill = !s.m
            ? "var(--ink-3)"
            : primary.has(s.m)
              ? "var(--chalk)"
              : secondary.has(s.m)
                ? "var(--steel-dim)"
                : "var(--ink-3)";
          return (
            <path key={i} d={s.d} fill={fill} stroke="var(--ink)" strokeWidth="0.6">
              {s.m && <title>{MUSCLE_LABELS[s.m]}</title>}
            </path>
          );
        })}
      </svg>
      <figcaption className="eyebrow">{label}</figcaption>
    </figure>
  );
}

export function MuscleMap({
  primary,
  secondary,
  className,
}: {
  primary: string[];
  secondary: string[];
  className?: string;
}) {
  const p = new Set(primary);
  const s = new Set(secondary.filter((m) => !p.has(m)));
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="flex items-end justify-center gap-6 sm:gap-10">
        <Figure shapes={FRONT} primary={p} secondary={s} label="Front" />
        <Figure shapes={BACK} primary={p} secondary={s} label="Back" />
      </div>
      <div className="flex items-center gap-5 text-xs text-steel">
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-chalk" /> Primary
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-steel-dim" /> Secondary
        </span>
      </div>
    </div>
  );
}

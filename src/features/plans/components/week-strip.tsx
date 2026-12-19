import { cn } from "@/lib/utils";
import { WEEKDAYS, WEEKDAY_SHORT, type Weekday } from "@/lib/domain";

export function WeekStrip({
  days,
  today,
  completedWeekdays = [],
  className,
}: {
  days: { weekday: number; name: string | null }[];
  today?: number;
  completedWeekdays?: number[];
  className?: string;
}) {
  const byDay = new Map(days.map((d) => [d.weekday, d.name]));
  return (
    <ol className={cn("grid grid-cols-7 gap-1", className)}>
      {WEEKDAYS.map((d) => {
        const name = byDay.get(d);
        const isToday = today === d;
        const done = completedWeekdays.includes(d);
        return (
          <li
            key={d}
            className={cn(
              "flex min-w-0 flex-col gap-1 rounded-sm border px-1.5 py-2",
              name ? "border-line-strong bg-ink-2" : "border-line bg-transparent",
              isToday && "border-signal",
            )}
            aria-label={`${WEEKDAY_SHORT[d as Weekday]}: ${name ?? "Rest"}${done ? ", done" : ""}${isToday ? ", today" : ""}`}
          >
            <span className={cn("font-mono text-[10px] uppercase tracking-wider", isToday ? "text-signal" : "text-steel")}>
              {WEEKDAY_SHORT[d as Weekday]}
            </span>
            <span className={cn("truncate text-[11px] font-medium leading-tight", name ? "text-chalk" : "text-steel-dim")}>
              {name ?? "Rest"}
            </span>
            <span className={cn("h-0.5 rounded-full", done ? "bg-chalk" : "bg-transparent")} aria-hidden />
          </li>
        );
      })}
    </ol>
  );
}

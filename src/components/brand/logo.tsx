import { cn } from "@/lib/utils";

/**
 * GRIT mark: a loaded bar seen end-on, reduced to two plates and a sleeve.
 * Original artwork, drawn in code.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-7", className)} fill="none">
      <rect x="1" y="1" width="30" height="30" rx="5" fill="currentColor" />
      <rect x="7" y="8" width="4" height="16" rx="1" fill="var(--ink)" />
      <rect x="12.5" y="10.5" width="3" height="11" rx="0.75" fill="var(--ink)" />
      <rect x="16.5" y="14.75" width="9" height="2.5" rx="0.6" fill="var(--ink)" />
    </svg>
  );
}

export function Logo({ className, showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-chalk", className)}>
      <LogoMark />
      {showWordmark && (
        <span className="display text-[1.6rem] leading-none tracking-[0.02em]" aria-label="GRIT">
          GRIT
        </span>
      )}
    </span>
  );
}

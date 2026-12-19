"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** A selectable chip with checkbox or radio semantics. */
export function ToggleChip({
  selected,
  onToggle,
  children,
  className,
  role = "checkbox",
  disabled,
  ...rest
}: {
  selected: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
  role?: "checkbox" | "radio";
  disabled?: boolean;
} & Omit<React.ComponentProps<"button">, "onClick" | "role">) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      disabled={disabled}
      onClick={onToggle}
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-md border px-3 py-2 text-left text-sm font-medium transition-colors disabled:opacity-50",
        selected
          ? "border-chalk bg-chalk text-ink"
          : "border-line-strong bg-ink-1 text-chalk-dim hover:border-steel-dim hover:text-chalk",
        className,
      )}
      {...rest}
    >
      {selected && <Check className="size-3.5 shrink-0" aria-hidden />}
      {children}
    </button>
  );
}

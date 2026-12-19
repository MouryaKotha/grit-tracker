"use client";

import { useOptimistic, useTransition } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { toggleFavoriteAction } from "../actions";

export function FavoriteButton({
  exerciseId,
  initial,
  name,
  className,
  withLabel = false,
}: {
  exerciseId: string;
  initial: boolean;
  name: string;
  className?: string;
  withLabel?: boolean;
}) {
  const [optimistic, setOptimistic] = useOptimistic(initial);
  const [, start] = useTransition();
  return (
    <button
      type="button"
      aria-pressed={optimistic}
      aria-label={optimistic ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const next = !optimistic;
        start(async () => {
          setOptimistic(next);
          const res = await toggleFavoriteAction(exerciseId, next);
          if (!res.ok) toast.error(res.error);
        });
      }}
      className={cn(
        "inline-flex items-center gap-2 rounded-md text-sm transition-colors",
        withLabel ? "h-10 border border-line-strong px-3.5 hover:border-steel-dim" : "size-9 justify-center hover:bg-ink-3",
        optimistic ? "text-chalk" : "text-steel hover:text-chalk",
        className,
      )}
    >
      <Star className={cn("size-[18px]", optimistic && "fill-chalk")} aria-hidden />
      {withLabel && (optimistic ? "Favorited" : "Favorite")}
    </button>
  );
}

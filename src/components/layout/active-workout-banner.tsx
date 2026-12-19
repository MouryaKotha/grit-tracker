import Link from "next/link";
import { Timer } from "lucide-react";

export function ActiveWorkoutBanner({ id, name }: { id: string; name: string }) {
  return (
    <Link
      href={`/workout/${id}`}
      className="flex items-center gap-3 border-b border-signal/30 bg-signal/10 px-5 py-2.5 text-sm text-chalk hover:bg-signal/15 lg:px-10"
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-signal" />
      </span>
      <Timer className="size-4 text-signal" aria-hidden />
      <span className="truncate">
        <span className="font-semibold">{name}</span> in progress
      </span>
      <span className="ml-auto font-semibold text-signal">Resume</span>
    </Link>
  );
}

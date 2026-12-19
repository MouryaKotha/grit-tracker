"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { signInWithGoogleAction } from "../actions";

export function GoogleButton({ next }: { next?: string }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        loading={pending}
        onClick={() =>
          start(async () => {
            const res = await signInWithGoogleAction(next);
            if (res && !res.ok) setError(res.error);
          })
        }
      >
        <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
          <path fill="currentColor" d="M21.35 11.1H12v2.98h5.35c-.23 1.4-1.66 4.1-5.35 4.1-3.22 0-5.85-2.67-5.85-5.96S8.78 6.26 12 6.26c1.83 0 3.06.78 3.76 1.45l2.57-2.47C16.68 3.7 14.55 2.8 12 2.8 6.92 2.8 2.8 6.92 2.8 12s4.12 9.2 9.2 9.2c5.31 0 8.83-3.73 8.83-8.99 0-.6-.06-1.06-.14-1.51z" />
        </svg>
        Continue with Google
      </Button>
      {error && <p className="text-xs text-red-400" role="alert">{error}</p>}
      <div className="flex items-center gap-3 py-2 text-xs text-steel-dim">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}

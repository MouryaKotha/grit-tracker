"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[grit] Unhandled error", { message: error.message, digest: error.digest });
  }, [error]);
  return (
    <main id="main" className="flex min-h-[70dvh] flex-col items-start justify-center gap-5 px-6 sm:px-16">
      <p className="eyebrow">Something broke</p>
      <h1 className="display text-[clamp(2.5rem,8vw,5rem)]">Failed rep.</h1>
      <p className="max-w-md text-steel">
        We could not load this page. Your data is safe. Try again, and if it keeps happening, sign out and back in.
        {error.digest && <span className="mt-2 block font-mono text-xs text-steel-dim">Reference: {error.digest}</span>}
      </p>
      <div className="flex gap-2">
        <Button onClick={reset}>Try again</Button>
        <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>Dashboard</Link>
      </div>
    </main>
  );
}

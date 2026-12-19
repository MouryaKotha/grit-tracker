"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#tracking", label: "Tracking" },
  { href: "#analytics", label: "Analytics" },
  { href: "#library", label: "Library" },
];

export function SiteNav({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="GRIT home">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="hidden flex-1 items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm text-steel hover:text-chalk">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          {signedIn ? (
            <Link href="/dashboard" className={buttonVariants({ size: "sm" })}>Open dashboard</Link>
          ) : (
            <>
              <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>Sign in</Link>
              <Link href="/signup" className={buttonVariants({ size: "sm" })}>Get started</Link>
            </>
          )}
        </div>
        <button
          type="button"
          className="ml-auto flex size-10 items-center justify-center rounded-md text-chalk md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-ink px-5 pb-6 pt-2 md:hidden">
        <nav aria-label="Mobile" className="flex flex-col">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-line py-3.5 text-[15px] text-chalk-dim">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {signedIn ? (
            <Link href="/dashboard" className={buttonVariants({ className: "col-span-2" })}>Open dashboard</Link>
          ) : (
            <>
              <Link href="/login" className={buttonVariants({ variant: "outline" })}>Sign in</Link>
              <Link href="/signup" className={buttonVariants()}>Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

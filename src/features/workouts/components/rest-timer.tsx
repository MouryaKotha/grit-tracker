"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRestTimer } from "../rest-timer-store";

export function RestTimerBar() {
  const { endsAt, duration, add, stop } = useRestTimer();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!endsAt) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [endsAt]);

  useEffect(() => {
    if (endsAt && now >= endsAt) {
      if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.([120, 80, 120]);
      stop();
    }
  }, [now, endsAt, stop]);

  if (!endsAt) return null;
  const remaining = Math.max(0, Math.ceil((endsAt - now) / 1000));
  const pct = duration ? Math.min(100, ((duration - remaining) / duration) * 100) : 100;
  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`Rest timer, ${mm} minutes ${ss} seconds remaining`}
      className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 overflow-hidden rounded-lg border border-line-strong bg-ink-2 shadow-2xl lg:bottom-6 lg:left-auto lg:right-6 lg:w-80"
    >
      <div className="absolute inset-y-0 left-0 bg-ink-3" style={{ width: `${pct}%` }} aria-hidden />
      <div className="relative flex items-center gap-3 p-3">
        <div className="flex-1">
          <p className="eyebrow">Rest</p>
          <p className="display text-3xl tabular">{mm}:{ss}</p>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={() => add(-15)} aria-label="Subtract 15 seconds"><Minus /></Button>
        <Button variant="ghost" size="icon-sm" onClick={() => add(15)} aria-label="Add 15 seconds"><Plus /></Button>
        <Button variant="ghost" size="icon-sm" onClick={stop} aria-label="Skip rest"><X /></Button>
      </div>
    </div>
  );
}

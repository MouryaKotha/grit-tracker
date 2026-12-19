"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type RestTimer = {
  endsAt: number | null;
  duration: number;
  start: (seconds: number) => void;
  add: (seconds: number) => void;
  stop: () => void;
};

/** Rest countdown. Stores an absolute end time so it survives reloads and backgrounding. */
export const useRestTimer = create<RestTimer>()(
  persist(
    (set, get) => ({
      endsAt: null,
      duration: 0,
      start: (seconds) => set({ endsAt: Date.now() + seconds * 1000, duration: seconds }),
      add: (seconds) => {
        const { endsAt, duration } = get();
        if (!endsAt) return;
        set({ endsAt: Math.max(Date.now(), endsAt + seconds * 1000), duration: Math.max(0, duration + seconds) });
      },
      stop: () => set({ endsAt: null, duration: 0 }),
    }),
    { name: "grit-rest-timer" },
  ),
);

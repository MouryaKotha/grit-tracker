"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ProfileInput } from "@/features/profile/schema";

type OnboardingDraft = {
  step: number;
  values: Partial<ProfileInput>;
  setStep: (step: number) => void;
  saveValues: (values: Partial<ProfileInput>) => void;
  reset: () => void;
};

/**
 * Keeps onboarding answers across refreshes within the tab. Session storage
 * only: nothing is kept after the tab closes, and the draft is cleared on submit.
 */
export const useOnboardingDraft = create<OnboardingDraft>()(
  persist(
    (set) => ({
      step: 0,
      values: {},
      setStep: (step) => set({ step }),
      saveValues: (values) => set({ values }),
      reset: () => set({ step: 0, values: {} }),
    }),
    { name: "grit-onboarding-draft", storage: createJSONStorage(() => sessionStorage) },
  ),
);

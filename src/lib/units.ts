import type { UnitSystem } from "./domain";

const KG_PER_LB = 0.45359237;
const CM_PER_IN = 2.54;

export const kgToLb = (kg: number) => kg / KG_PER_LB;
export const lbToKg = (lb: number) => lb * KG_PER_LB;
export const cmToIn = (cm: number) => cm / CM_PER_IN;
export const inToCm = (inches: number) => inches * CM_PER_IN;

export const round = (n: number, dp = 1) => {
  const f = 10 ** dp;
  return Math.round(n * f) / f;
};

export function weightUnit(system: UnitSystem) {
  return system === "imperial" ? "lb" : "kg";
}

/** Convert stored kilograms to the display unit. */
export function displayWeight(kg: number | null | undefined, system: UnitSystem, dp = 1): number | null {
  if (kg == null) return null;
  return round(system === "imperial" ? kgToLb(kg) : kg, dp);
}

/** Convert a value typed in the display unit back to kilograms for storage. */
export function toKg(value: number, system: UnitSystem): number {
  return round(system === "imperial" ? lbToKg(value) : value, 2);
}

export function formatWeight(kg: number | null | undefined, system: UnitSystem, dp = 1): string {
  const v = displayWeight(kg, system, dp);
  return v == null ? "–" : `${v.toLocaleString("en-US")} ${weightUnit(system)}`;
}

export function formatHeight(cm: number | null | undefined, system: UnitSystem): string {
  if (cm == null) return "–";
  if (system === "metric") return `${round(cm, 0)} cm`;
  const totalIn = Math.round(cmToIn(cm));
  return `${Math.floor(totalIn / 12)} ft ${totalIn % 12} in`;
}

/** Epley estimated one rep max. */
export function estimateOneRepMax(weight: number, reps: number): number {
  if (reps <= 0) return 0;
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
}

import { describe, expect, it } from "vitest";
import { displayWeight, estimateOneRepMax, formatHeight, formatWeight, toKg } from "./units";

describe("units", () => {
  it("round-trips kg and lb", () => {
    expect(toKg(225, "imperial")).toBeCloseTo(102.06, 2);
    expect(displayWeight(102.06, "imperial", 0)).toBe(225);
    expect(toKg(100, "metric")).toBe(100);
  });
  it("formats weight and height", () => {
    expect(formatWeight(null, "metric")).toBe("–");
    expect(formatWeight(1234.5, "metric", 0)).toBe("1,235 kg");
    expect(formatHeight(180, "imperial")).toBe("5 ft 11 in");
    expect(formatHeight(180, "metric")).toBe("180 cm");
  });
  it("estimates one rep max with Epley", () => {
    expect(estimateOneRepMax(100, 1)).toBe(100);
    expect(estimateOneRepMax(100, 5)).toBeCloseTo(116.67, 2);
    expect(estimateOneRepMax(100, 0)).toBe(0);
  });
});

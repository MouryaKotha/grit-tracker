import { describe, expect, it } from "vitest";
import { formatRange, formatRest, plural, safeRedirectPath, slugify } from "./utils";

describe("utils", () => {
  it("only allows same-origin redirects", () => {
    expect(safeRedirectPath("/routines/1")).toBe("/routines/1");
    expect(safeRedirectPath("//evil.com")).toBe("/dashboard");
    expect(safeRedirectPath("/\\evil.com")).toBe("/dashboard");
    expect(safeRedirectPath("https://evil.com")).toBe("/dashboard");
    expect(safeRedirectPath(null, "/x")).toBe("/x");
  });
  it("slugifies names", () => {
    expect(slugify("  Zercher Squat (Paused)! ")).toBe("zercher-squat-paused");
    expect(slugify("Ça va")).toBe("ca-va");
  });
  it("formats rest and ranges", () => {
    expect(formatRest(45)).toBe("45s");
    expect(formatRest(90)).toBe("1:30");
    expect(formatRest(120)).toBe("2 min");
    expect(formatRange(8, 12)).toBe("8–12");
    expect(formatRange(5, 5)).toBe("5");
  });
});

describe("plural", () => {
  it("uses the singular only for one", () => {
    expect(plural(1, "set")).toBe("1 set");
    expect(plural(0, "set")).toBe("0 sets");
    expect(plural(3, "exercise")).toBe("3 exercises");
  });
});

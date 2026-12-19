import { test, expect } from "@playwright/test";

test.describe("landing page", () => {
  test("renders hero, sections and CTAs", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Track every rep");
    for (const id of ["features-heading", "tracking-heading", "analytics-heading", "library-heading", "cta-heading"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.getByText("Example data")).toBeVisible();
    await page.getByRole("link", { name: "Create your account" }).first().click();
    await expect(page).toHaveURL(/\/signup$/);
    expect(errors).toEqual([]);
  });

  test("copy has no em dashes", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("body").innerText();
    expect(text).not.toContain("—");
  });

  test("mobile menu opens and links work", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
    await page.locator("#mobile-menu").getByRole("link", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test("no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

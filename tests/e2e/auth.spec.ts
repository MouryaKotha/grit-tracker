import { test, expect } from "@playwright/test";
import { getEmailLink, login, PASSWORD, uniqueEmail, createOnboardedUser } from "./helpers";

test.describe("authentication and onboarding", () => {
  test("protected routes redirect to login with next", async ({ page }) => {
    await page.goto("/routines");
    await expect(page).toHaveURL(/\/login\?next=%2Froutines/);
  });

  test("signup, verify email, onboarding, logout and login", async ({ page }) => {
    const email = uniqueEmail("signup");
    await page.goto("/signup");
    await page.getByLabel("Name").fill("Avery");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password", { exact: true }).fill("weak");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByText("Use at least 8 characters.")).toBeVisible();
    await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page).toHaveURL(/\/verify-email/);
    await expect(page.getByText(email)).toBeVisible();

    // Unverified users cannot sign in.
    await page.goto("/login");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText(/Confirm your email before signing in/)).toBeVisible();

    const link = await getEmailLink(email, "/auth/confirm");
    await page.goto(link);
    await expect(page).toHaveURL(/\/onboarding/);

    // Step 1
    await expect(page.getByLabel("What should we call you?")).toHaveValue("Avery");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Enter your age.")).toBeVisible();
    await page.getByLabel("Age").fill("31");
    await page.getByLabel("Height").fill("176");
    await page.getByLabel("Bodyweight").fill("78.4");
    await page.getByRole("button", { name: "Continue" }).click();

    // Step 2
    await expect(page.getByRole("heading", { name: "Your goal" })).toBeVisible();
    await page.getByRole("radio", { name: "Build muscle" }).click();
    await page.getByRole("radio", { name: /Beginner/ }).click();
    await page.getByRole("radio", { name: "Hypertrophy" }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    // Persisted draft survives a reload.
    await page.reload();
    await expect(page.getByRole("heading", { name: "Your schedule" })).toBeVisible();

    // Step 3
    await page.getByRole("radio", { name: "4 days" }).click();
    await page.getByRole("radio", { name: "60 min" }).click();
    await page.getByRole("radio", { name: "Active job or daily walks" }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    // Step 4
    await page.getByRole("checkbox", { name: "Dumbbells" }).click();
    await page.getByRole("checkbox", { name: "Cable station" }).click();
    await page.getByRole("checkbox", { name: "Back" }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    // Step 5
    await page.getByLabel(/Injuries or limitations/).fill("Old left knee sprain, avoid deep lunges.");
    await page.getByRole("button", { name: "Finish setup" }).click();

    await expect(page).toHaveURL(/\/dashboard\?welcome=1/);
    await expect(page.getByText("Recommended for you").first()).toBeVisible();
    await expect(page.getByText("Beginner Upper / Lower").first()).toBeVisible();

    // Profile persisted and editable later.
    await page.goto("/profile");
    await expect(page.getByLabel("Age")).toHaveValue("31");
    await expect(page.getByLabel(/Injuries or limitations/)).toHaveValue("Old left knee sprain, avoid deep lunges.");
    await expect(page.getByRole("checkbox", { name: "Dumbbells" })).toHaveAttribute("aria-checked", "true");
    await page.getByLabel("Age").fill("32");
    await page.getByRole("button", { name: "Save profile" }).click();
    await expect(page.getByText("Profile saved")).toBeVisible();
    await page.reload();
    await expect(page.getByLabel("Age")).toHaveValue("32");

    // Logout
    await page.getByRole("button", { name: "Sign out" }).first().click();
    await expect(page).toHaveURL(/\/login\?signed_out=1/);
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/);

    // Login again lands on dashboard (session persisted in cookies).
    await login(page, email);
    await expect(page).toHaveURL(/\/dashboard/);
    await page.reload();
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("wrong password shows an error", async ({ page }) => {
    const { email } = await createOnboardedUser("wrongpw");
    await page.goto("/login");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password", { exact: true }).fill("not-the-password1");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("That email and password do not match.")).toBeVisible();
  });

  test("forgot and reset password", async ({ page }) => {
    const { email } = await createOnboardedUser("reset");
    await page.goto("/forgot-password");
    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Send reset link" }).click();
    await expect(page.getByRole("status")).toContainText("reset link is on its way");
    const link = await getEmailLink(email, "type=recovery");
    await page.goto(link);
    await expect(page).toHaveURL(/\/reset-password/);
    await page.getByLabel("New password", { exact: true }).fill("Brand-new-pass-9");
    await page.getByLabel("Confirm new password").fill("Brand-new-pass-9");
    await page.getByRole("button", { name: "Update password" }).click();
    await expect(page).toHaveURL(/\/dashboard\?password=updated/);
    await page.getByRole("link", { name: "Profile" }).first().click();
    await page.getByRole("button", { name: "Sign out" }).first().click();
    await login(page, email, "Brand-new-pass-9");
  });

  test("signed-in users skip auth pages", async ({ page }) => {
    const { email } = await createOnboardedUser("skip");
    await login(page, email);
    await page.goto("/login");
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("expired reset link shows recovery", async ({ page }) => {
    await page.goto("/auth/confirm?token_hash=bogus&type=recovery&next=/reset-password");
    await expect(page).toHaveURL(/\/auth\/error\?reason=reset/);
    await expect(page.getByRole("link", { name: "Request a new link" })).toBeVisible();
  });
});

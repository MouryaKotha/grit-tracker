import { test, expect } from "@playwright/test";
import { admin, createOnboardedUser, login } from "./helpers";

test.describe("exercise library", () => {
  test("search, filter, detail, favorite and custom exercise", async ({ page }) => {
    const { email } = await createOnboardedUser("lib");
    await login(page, email);
    await page.goto("/exercises");
    await page.waitForLoadState("networkidle");
    await expect(page.getByText(/\d+ exercises/)).toBeVisible();

    await page.getByLabel("Search exercises").fill("squat");
    await expect(page).toHaveURL(/q=squat/);
    await expect(page.getByRole("link", { name: "Barbell Back Squat" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Lat Pulldown" })).toHaveCount(0);

    await page.getByLabel("Search exercises").fill("");
    await page.getByRole("group", { name: "Muscle group" }).getByRole("checkbox", { name: "Chest" }).click();
    await expect(page).toHaveURL(/region=chest/);
    await page.getByRole("button", { name: /Filters/ }).click();
    await page.getByRole("group", { name: "Equipment" }).getByRole("checkbox", { name: "Cable" }).click();
    await expect(page).toHaveURL(/equipment=cable/);
    await expect(page.getByRole("link", { name: "Cable Crossover" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Barbell Bench Press", exact: true })).toHaveCount(0);
    await page.getByRole("group", { name: "Difficulty" }).getByRole("checkbox", { name: "Advanced" }).click();
    await expect(page.getByText("No exercises match")).toBeVisible();
    await page.getByRole("button", { name: "Clear all" }).click();
    await expect(page).toHaveURL(/\/exercises$/);

    await page.goto("/exercises/barbell-bench-press");
    await expect(page.getByRole("heading", { name: "Barbell Bench Press" })).toBeVisible();
    await expect(page.getByText("Recommended reps")).toBeVisible();
    await expect(page.getByText("How to perform it")).toBeVisible();
    await expect(page.getByRole("img", { name: "Front" })).toBeVisible();
    await page.getByRole("button", { name: /Add Barbell Bench Press to favorites/ }).click();
    await expect(page.getByRole("button", { name: /Remove Barbell Bench Press from favorites/ })).toBeVisible();
    await page.goto("/exercises?favorites=1");
    await expect(page.getByRole("link", { name: "Barbell Bench Press", exact: true })).toBeVisible();
    await expect(page.getByText("1 exercise", { exact: true })).toBeVisible();

    await page.goto("/exercises/new");
    await page.getByLabel("Name", { exact: true }).fill("Landmine Press");
    await page.getByLabel("Equipment").selectOption("barbell");
    await page.getByRole("group", { name: "Primary muscles" }).getByRole("checkbox", { name: "Front delts" }).click();
    await page.getByRole("group", { name: "Secondary muscles" }).getByRole("checkbox", { name: "Triceps" }).click();
    await page.getByLabel(/Instructions/).fill("Hold the end of the bar at shoulder height\nPress up and forward\nLower under control");
    await page.getByRole("button", { name: "Create exercise" }).click();
    await expect(page).toHaveURL(/\/exercises\/landmine-press-/);
    await expect(page.getByRole("heading", { name: "Landmine Press" })).toBeVisible();
    await expect(page.getByText("Press up and forward")).toBeVisible();

    await page.getByRole("link", { name: "Edit" }).click();
    await page.getByLabel("Name", { exact: true }).fill("Half-Kneeling Landmine Press");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByRole("heading", { name: "Half-Kneeling Landmine Press" })).toBeVisible();

    await page.goto("/exercises?custom=1");
    await expect(page.getByRole("link", { name: "Half-Kneeling Landmine Press" })).toBeVisible();
  });
});

test.describe("routines, plans and workouts", () => {
  test("create, edit, reorder, duplicate and delete a routine", async ({ page }) => {
    const { email } = await createOnboardedUser("routine");
    await login(page, email);
    await page.goto("/routines");
    await expect(page.getByText("No routines yet")).toBeVisible();
    await page.getByRole("link", { name: "New routine" }).first().click();

    await page.getByLabel("Routine name").fill("Garage Push");
    await page.getByRole("button", { name: "Add exercises" }).first().click();
    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Search exercises").fill("push-up");
    await dialog.getByRole("button", { name: /Push-Up/ }).click();
    await dialog.getByLabel("Search exercises").fill("lateral raise");
    await dialog.getByRole("button", { name: /Dumbbell Lateral Raise/ }).click();
    await dialog.getByRole("button", { name: "Add 2 exercises" }).click();

    await expect(page.getByText("2 exercises · 6 working sets")).toBeVisible();
    await page.getByLabel("Sets").first().fill("4");
    await expect(page.getByText("2 exercises · 7 working sets")).toBeVisible();
    await page.getByRole("button", { name: "Move Dumbbell Lateral Raise up" }).click();
    await page.getByRole("button", { name: "Exercise notes" }).first().click();
    await page.getByPlaceholder("Cues, tempo, machine settings").fill("Pause at the top");
    await page.getByRole("button", { name: "Save routine" }).click();
    await expect(page).toHaveURL(/\/routines\/[0-9a-f-]{36}$/);

    await page.reload();
    const names = page.locator("ol > li p.font-semibold");
    await expect(names.nth(0)).toHaveText("Dumbbell Lateral Raise");
    await expect(names.nth(1)).toHaveText("Push-Up");
    await expect(page.getByPlaceholder("Cues, tempo, machine settings")).toHaveValue("Pause at the top");

    // Invalid input is rejected client side.
    await page.getByLabel("Reps max").first().fill("2");
    await page.getByRole("button", { name: "Save routine" }).click();
    await expect(page.getByText("Must be at least the minimum.")).toBeVisible();
    await page.getByLabel("Reps max").first().fill("20");

    await page.getByRole("button", { name: "Remove Push-Up" }).click();
    await page.getByRole("button", { name: "Save routine" }).click();
    await expect(page.getByText("Routine saved")).toBeVisible();

    await page.goto("/routines");
    await expect(page.getByText("1 exercise · 3 sets")).toBeVisible();
    await page.getByRole("button", { name: "Actions for Garage Push" }).click();
    await page.getByRole("menuitem", { name: "Duplicate" }).click();
    await expect(page.getByRole("link", { name: "Garage Push (copy)" })).toBeVisible();
    await page.getByRole("button", { name: "Actions for Garage Push (copy)" }).click();
    await page.getByRole("menuitem", { name: "Delete" }).click();
    await page.getByRole("button", { name: "Delete routine" }).click();
    await expect(page.getByRole("link", { name: "Garage Push (copy)" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Garage Push", exact: true })).toBeVisible();
  });

  test("adopt a plan, edit schedule, log a workout and see it on the dashboard", async ({ page }) => {
    const { email } = await createOnboardedUser("plan");
    await login(page, email);

    await page.goto("/plans");
    await expect(page.getByText("Recommended for you")).toBeVisible();
    await page.getByRole("link", { name: "Intermediate Push / Pull / Legs" }).click();
    await expect(page.getByText("6 days a week")).toBeVisible();
    await page.getByRole("button", { name: "Use this plan" }).click();
    await expect(page).toHaveURL(/\/plans\/[0-9a-f-]{36}\?adopted=1/);
    await expect(page.getByText("Plan added to your account")).toBeVisible();

    // Make every day a training day so "today" always has a workout.
    await page.getByLabel("Sunday").selectOption({ label: "Push A (6 exercises)" });
    await expect(page.getByText("7 training days, 0 rest")).toBeVisible();
    await page.reload();
    await expect(page.getByLabel("Sunday").locator("option:checked")).toHaveText(/Push A/);

    // Then make Sunday rest again to test removal.
    await page.getByLabel("Sunday").selectOption("");
    await expect(page.getByText("6 training days, 1 rest")).toBeVisible();

    await page.getByLabel("Name").fill("My PPL");
    await page.getByRole("button", { name: "Save details" }).click();
    await expect(page.getByText("Plan saved")).toBeVisible();

    await page.goto("/routines");
    await expect(page.getByRole("link", { name: "Push A" })).toBeVisible();
    await expect(page.getByText("My PPL").first()).toBeVisible();

    // Empty quick workout from the dashboard.
    await page.goto("/dashboard");
    await expect(page.getByText("Current plan")).toBeVisible();
    await page.getByRole("button", { name: "Empty workout" }).click();
    await expect(page).toHaveURL(/\/workout\/[0-9a-f-]{36}$/);
    await expect(page.getByText("Empty workout")).toBeVisible();
    await page.getByRole("button", { name: "Add exercises" }).first().click();
    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Search exercises").fill("goblet");
    await dialog.getByRole("button", { name: /Goblet Squat/ }).click();
    await dialog.getByRole("button", { name: "Add 1 exercise" }).click();
    await expect(page.getByRole("heading", { name: "Goblet Squat" })).toBeVisible();

    await page.getByLabel("Set 1 weight in kg").fill("32");
    await page.getByLabel("Set 1 reps").fill("10");
    await page.getByRole("button", { name: "Complete set 1" }).click();
    await expect(page.getByRole("timer")).toBeVisible();
    await expect(page.getByText("1/3")).toBeVisible();
    await page.getByRole("button", { name: "Skip rest" }).click();

    // Resume banner appears across the app.
    await page.goto("/exercises");
    await page.getByRole("link", { name: /in progress/ }).click();
    await expect(page).toHaveURL(/\/workout\//);
    await expect(page.getByLabel("Set 1 weight in kg")).toHaveValue("32");

    await page.getByRole("button", { name: "Finish workout" }).click();
    await page.getByRole("button", { name: "Save workout" }).click();
    await expect(page).toHaveURL(/\/dashboard\?finished=/);
    await expect(page.getByText("Workout saved.")).toBeVisible();
    await expect(page.getByText("Quick workout").first()).toBeVisible();
    await expect(page.getByText("Goblet Squat")).toBeVisible();
    await expect(page.getByText("Best set 32 kg × 10")).toBeVisible();
    await expect(page.getByText("1 set", { exact: true })).toBeVisible();

    // Bodyweight log
    await page.getByLabel(/Today's bodyweight/).fill("81.2");
    await page.getByRole("button", { name: "Log" }).click();
    await expect(page.getByText("Bodyweight logged")).toBeVisible();
    await expect(page.getByText("81.2 kg").first()).toBeVisible();
  });

  test("other users' records are not reachable by URL", async ({ page }) => {
    const owner = await createOnboardedUser("owner");
    const a = admin();
    const { data: r } = await a.from("routines").insert({ owner_id: owner.id, name: "Secret" }).select("id").single();
    const intruder = await createOnboardedUser("intruder");
    await login(page, intruder.email);
    // Streamed responses keep a 200 status; Next renders the not-found UI with a noindex tag.
    await page.goto(`/routines/${r!.id}`);
    await expect(page.getByText("Missed the lift.")).toBeVisible();
    await expect(page.getByText("Secret")).toHaveCount(0);
    await page.goto("/plans/not-a-uuid");
    await expect(page.getByText("Missed the lift.")).toBeVisible();
  });

  test("users who skipped onboarding are sent there", async ({ page }) => {
    const a = admin();
    const email = `e2e-noonb-${Date.now()}@example.test`;
    await a.auth.admin.createUser({ email, password: "Strong-pass-123", email_confirm: true });
    await login(page, email);
    await expect(page).toHaveURL(/\/onboarding/);
    await page.goto("/plans");
    await expect(page).toHaveURL(/\/onboarding/);
  });
});

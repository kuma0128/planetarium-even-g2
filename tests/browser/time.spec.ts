import { test, expect } from "@playwright/test";

test("Tokyo dusk uses the visible Sun for daylight and its geometric altitude for twilight", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-01T07:25:00Z"));
  await page.goto("/");
  await page.locator("#location-form button").click();
  await expect(page.locator("#light-label")).toHaveText("Daylight: simulated stars");

  await page.clock.setFixedTime(new Date("2026-12-01T07:57:00Z"));
  await page.locator("#now").click();
  await expect(page.locator("#light-label")).toHaveText("Twilight");

  await page.clock.setFixedTime(new Date("2026-12-01T09:00:00Z"));
  await page.locator("#tonight").click();
  await expect(page.locator("#time-note")).toContainText("The sky is already dark");
  await expect(page.locator("#light-label")).toHaveText("Night sky");
});

test("An invalid date keeps the selected sky time and explains itself", async ({ page }) => {
  await page.goto("/");
  await page.locator("#date").fill("2026-01-15T21:00");
  await page.locator("#date").press("Tab");
  await expect(page.locator("#custom")).toHaveAttribute("aria-pressed", "true");
  await page.locator("#date").fill("");
  await page.locator("#date").press("Tab");
  await expect(page.locator("#time-note")).toHaveText("Choose a valid date and time.");
  await expect(page.locator("#custom")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#sky-period")).toHaveText("Custom");
});

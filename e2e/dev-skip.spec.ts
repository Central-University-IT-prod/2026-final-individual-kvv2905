import { expect, test } from "@playwright/test";
import { preparePlayers } from "./helpers";

test("dev tools can skip directly to round two board", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });

  await page.goto("/dev");
  await page.getByRole("button", { name: "Skip to round 2" }).click();

  await expect(page).toHaveURL(/\/round\/2\/board$/);
  await expect(page.getByRole("heading", { name: "Round 2" })).toBeVisible();
});

test("dev tools can skip directly to final entry", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });

  await page.goto("/dev");
  await page.getByRole("button", { name: "Skip to final" }).click();

  await expect(page).toHaveURL(/\/final$/);
  await expect(page.getByRole("heading", { name: "Final round", exact: true })).toBeVisible();
});

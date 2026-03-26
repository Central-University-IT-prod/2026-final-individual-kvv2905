import { expect, test } from "@playwright/test";

test("setup validates input and starts game", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Save players" }).click();
  await expect(page.getByText("Enter a player name.")).toHaveCount(3);

  await page.getByLabel("Key for player 2").selectOption("KeyA");
  await page.getByRole("button", { name: "Save players" }).click();
  await expect(page.getByText("Player keys must be unique.")).toBeVisible();

  await page.getByLabel("Key for player 2").selectOption("KeyL");
  await page.locator("#player-name-1").fill("Alice");
  await page.locator("#player-name-2").fill("Bob");
  await page.locator("#player-name-3").fill("Carol");

  await page.getByRole("button", { name: "Save players" }).click();

  await expect(page.getByRole("heading", { name: "Players are ready" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Go to round one board" })).toBeVisible();
});

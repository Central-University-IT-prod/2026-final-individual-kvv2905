import { expect, test } from "@playwright/test";
import { openRoundOneBoard, preparePlayers, setPlayerScoresViaStorage } from "./helpers";

test("normal question phase restores after page reload", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });
  await openRoundOneBoard(page);

  await page.locator(".round-board__cell:not(.round-board__cell--dev-special)").first().click();
  await page.keyboard.press("a");
  await page.locator(".round-question__answer-input[type='text']").fill("temporary answer");

  await page.reload();

  await expect(page).toHaveURL(/\/round\/1\/question$/);
  await expect(page.locator(".round-question__answer-input[type='text']")).toHaveValue(
    "temporary answer"
  );
  await expect(page.getByText("Now answering")).toBeVisible();
});

test("special question stage restores after reload", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });
  await openRoundOneBoard(page);

  await page.locator(".round-board__cell--dev-cat").first().click();
  await page.getByRole("button", { name: "Bob" }).click();
  await expect(page.getByText("Stake for Bob")).toBeVisible();

  await page.reload();

  await expect(page).toHaveURL(/\/round\/1\/question$/);
  await expect(page.getByText("Stake for Bob")).toBeVisible();
  await expect(page.getByRole("button", { name: "100", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "500", exact: true })).toBeVisible();
});

test("auction bidding stage restores after reload", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });
  await openRoundOneBoard(page);
  await setPlayerScoresViaStorage(page, [1500, 1400, 1300]);
  await page.reload();

  await page.locator(".round-board__cell--dev-auction").first().click();
  await page.locator(".round-question__answer-input[type='number']").fill("250");

  await page.reload();

  await expect(page).toHaveURL(/\/round\/1\/question$/);
  await expect(page.getByRole("heading", { name: "Auction" })).toBeVisible();
  await expect(page.locator(".round-question__answer-input[type='number']")).toHaveValue("250");
});

import { expect, test } from "@playwright/test";
import {
  finishRoundOneViaStorage,
  finishRoundTwoViaStorage,
  openRoundOneBoard,
  preparePlayers,
  setPlayerScoresViaStorage
} from "./helpers";

test("route guards block skipping rounds and question peeking via history", async ({ page }) => {
  await preparePlayers(page);
  await openRoundOneBoard(page);

  await page.goto("/round/2/board");
  await expect(page).toHaveURL(/\/round\/1\/board$/);

  await page.locator(".round-board__cell:not(.round-board__cell--dev-special)").first().click();
  await expect(page).toHaveURL(/\/round\/1\/question$/);

  await page.goBack();
  await expect(page).toHaveURL(/\/round\/1\/question$/);

  await page.goto("/");
  await expect(page).toHaveURL(/\/round\/1\/question$/);

  await finishRoundOneViaStorage(page);
  await page.reload();
  await expect(page).toHaveURL(/\/round\/1\/board$/);

  await page.goto("/round/2/board");
  await expect(page).toHaveURL(/\/round\/2\/board$/);

  await page.goto("/final");
  await expect(page).toHaveURL(/\/round\/2\/board$/);

  await finishRoundTwoViaStorage(page);
  await setPlayerScoresViaStorage(page, [1200, 400, -100]);
  await page.reload();

  await page.goto("/final");
  await expect(page).toHaveURL(/\/final$/);

  await page.goto("/result");
  await expect(page).toHaveURL(/\/final$/);
});

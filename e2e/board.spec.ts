import { expect, test } from "@playwright/test";
import {
  finishRoundOneViaStorage,
  finishRoundTwoViaStorage,
  openRoundOneBoard,
  preparePlayers
} from "./helpers";

test("board shows keys, hides played cells, and supports round transitions", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });
  await openRoundOneBoard(page);

  await expect(page.locator(".round-board__players-list li").first()).toContainText("key A");

  const normalCell = page
    .locator(".round-board__cell:not(.round-board__cell--dev-special)")
    .first();
  const pickedCost = Number.parseInt((await normalCell.innerText()).trim(), 10);

  await normalCell.click();
  await page.keyboard.press("a");

  const correctAnswer =
    (await page.locator(".round-question__dev-answer strong").textContent())?.trim() ?? "";

  await page.locator(".round-question__answer-input").fill(correctAnswer);
  await page.getByRole("button", { name: "Check answer" }).click();

  await expect(page).toHaveURL(/\/round\/1\/board$/);
  await expect(page.locator(".round-board__played-cell")).toHaveCount(1);
  await expect(page.locator(".round-board__players-list li").first()).toContainText(
    `Alice: ${pickedCost}`
  );

  await finishRoundOneViaStorage(page);
  await page.reload();
  await expect(page.getByRole("link", { name: "Open round summary" })).toBeVisible();
  await page.getByRole("link", { name: "Open round summary" }).click();

  await expect(page).toHaveURL(/\/round\/1\/summary$/);
  await page.getByRole("link", { name: "Go to round two" }).click();
  await expect(page).toHaveURL(/\/round\/2\/board$/);

  await finishRoundTwoViaStorage(page);
  await page.reload();
  await expect(page.getByRole("link", { name: "Open second round summary" })).toBeVisible();
  await page.getByRole("link", { name: "Open second round summary" }).click();
  await expect(page).toHaveURL(/\/round\/2\/summary$/);
});

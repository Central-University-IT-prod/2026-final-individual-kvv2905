import { expect, test } from "@playwright/test";
import { openRoundOneBoard, preparePlayers, setPlayerScoresViaStorage } from "./helpers";

test("normal question allows another player to answer after incorrect attempt", async ({
  page
}) => {
  await preparePlayers(page, { enableDevMode: true });
  await openRoundOneBoard(page);

  const normalCell = page
    .locator(".round-board__cell:not(.round-board__cell--dev-special)")
    .first();
  const pickedCost = Number.parseInt((await normalCell.innerText()).trim(), 10);

  await normalCell.click();
  await expect(page).toHaveURL(/\/round\/1\/question$/);

  await page.keyboard.press("a");
  await page.locator(".round-question__answer-input").fill("wrong answer");
  await page.getByRole("button", { name: "Check answer" }).click();

  await expect(page).toHaveURL(/\/round\/1\/question$/);
  await expect(page.getByText(`Incorrect: -${pickedCost} points.`)).toBeVisible();

  await page.keyboard.press("l");

  const correctAnswer =
    (await page.locator(".round-question__dev-answer strong").textContent())?.trim() ?? "";

  await page.locator(".round-question__answer-input").fill(correctAnswer);
  await page.getByRole("button", { name: "Check answer" }).click();

  await expect(page).toHaveURL(/\/round\/1\/board$/);
  await expect(page.locator(".round-board__players-list li").nth(0)).toContainText(
    `Alice: -${pickedCost}`
  );
  await expect(page.locator(".round-board__players-list li").nth(1)).toContainText(
    `Bob: ${pickedCost}`
  );
});

test("cat in the bag flow works in dev mode", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });
  await openRoundOneBoard(page);

  const catCell = page.locator(".round-board__cell--dev-cat").first();
  await expect(catCell).toBeVisible();
  await catCell.click();

  await expect(page.getByText("Special: Cat in the bag")).toBeVisible();
  await page.getByRole("button", { name: "Bob" }).click();
  await page.getByRole("button", { name: "100", exact: true }).click();

  const correctAnswer =
    (await page.locator(".round-question__dev-answer strong").textContent())?.trim() ?? "";

  await page.locator(".round-question__answer-input").fill(correctAnswer);
  await page.getByRole("button", { name: "Check answer" }).click();

  await expect(page).toHaveURL(/\/round\/1\/board$/);
});

test("auction flow works with bids and answer resolution", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });
  await openRoundOneBoard(page);
  await setPlayerScoresViaStorage(page, [1500, 1400, 1300]);
  await page.reload();

  const auctionCell = page.locator(".round-board__cell--dev-auction").first();
  await expect(auctionCell).toBeVisible();
  await auctionCell.click();

  await expect(page.getByText("Special: Auction")).toBeVisible();
  await page.locator(".round-question__answer-input[type='number']").fill("700");
  await page.getByRole("button", { name: "Place bid" }).click();
  await page.getByRole("button", { name: "Pass" }).click();
  await page.getByRole("button", { name: "Pass" }).click();

  const correctAnswer =
    (await page.locator(".round-question__dev-answer strong").textContent())?.trim() ?? "";

  await page.locator(".round-question__answer-input[type='text']").fill(correctAnswer);
  await page.getByRole("button", { name: "Check answer" }).click();

  await expect(page).toHaveURL(/\/round\/1\/board$/);
});

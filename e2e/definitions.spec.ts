import { expect, test, type Page } from "@playwright/test";

const card = (page: Page) => page.getByTestId("flashcard");
const left = (page: Page) => page.getByTestId("cards-left");

async function swipe(page: Page, dx: number) {
  const box = (await card(page).boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y, { steps: 5 });
  await page.mouse.up();
}

test("pick a syllabus and chapters, then work through the stack", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation").getByRole("link", { name: "Definition revision" }).click();
  await expect(page).toHaveURL(/\/definitions$/);
  for (const code of ["K326", "K223", "K323"]) {
    await expect(page.getByRole("button", { name: code })).toBeVisible();
  }
  await page.getByRole("button", { name: "K323" }).click();

  // Practice only opens up while at least one chapter is lit.
  const practice = page.getByRole("button", { name: "Practice" });
  const chapter = page.getByRole("button", { name: "1. Physical quantities" });
  await expect(practice).toBeDisabled();
  await chapter.click();
  await expect(chapter).toHaveAttribute("aria-pressed", "true");
  await expect(practice).toBeEnabled();
  await chapter.click();
  await expect(practice).toBeDisabled();
  await chapter.click();
  await practice.click();
  await expect(left(page)).toHaveText("3 cards left");

  // Nothing to mark until the definition is showing.
  await swipe(page, 200);
  await expect(page.getByTestId("definition")).toHaveCount(0);
  await expect(left(page)).toHaveText("3 cards left");

  // Left: the card goes back, and a different one comes up.
  const missed = await page.getByTestId("term").innerText();
  await card(page).click();
  await expect(page.getByTestId("definition")).toBeVisible();
  await swipe(page, -200);
  await expect(page.getByTestId("term")).not.toHaveText(missed);
  await expect(left(page)).toHaveText("3 cards left");

  // Right: the card is done. The missed one comes round again, last here.
  for (const next of ["2 cards left", "1 card left"]) {
    await card(page).click();
    await swipe(page, 200);
    await expect(left(page)).toHaveText(next);
  }
  await expect(page.getByTestId("term")).toHaveText(missed);
  await card(page).click();
  await page.getByRole("button", { name: /Recalled it/ }).click();
  await expect(page.getByText("Congratulations! You are all done :)")).toBeVisible();
});

test("works by keyboard", async ({ page }) => {
  await page.goto("/definitions");
  await page.getByRole("button", { name: "K223" }).click();
  await page.getByRole("button", { name: "9. EM waves" }).click();
  await page.getByRole("button", { name: "Practice" }).click();
  await card(page).press("Enter");
  await expect(page.getByTestId("definition")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByTestId("definition")).toHaveCount(0);
  await card(page).press("Enter");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByText("Congratulations! You are all done :)")).toBeVisible();
});

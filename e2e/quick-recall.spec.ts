import { expect, test, type Page } from "@playwright/test";
import { QUIZZES } from "../lib/quizzes";

const prefixes = QUIZZES[0].questions;
const strip = (s: string) => s.replaceAll("$", "");

/** Works out which question is up, and where its options landed. */
async function current(page: Page) {
  // KaTeX keeps its source in an annotation, so read that where there is one.
  const read = (el: Element) =>
    (el.querySelector("annotation") ?? el).textContent!.trim();
  const prompt = await page.getByTestId("question").evaluate(read);
  const labels = await page
    .getByTestId("option")
    .evaluateAll((els) =>
      els.map((el) =>
        (el.querySelector("annotation") ?? el).textContent!.trim(),
      ),
    );
  const question = prefixes.find((q) => strip(q.prompt) === prompt)!;
  return { question, right: labels.indexOf(strip(question.answer as string)) };
}

test("play the prefixes quiz, with one wrong answer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation").getByRole("link", { name: "Quick recall" }).click();
  for (const quiz of QUIZZES) {
    await expect(page.getByRole("heading", { name: quiz.title })).toBeVisible();
  }
  await page.getByRole("link", { name: /Physics prefixes/ }).click();
  await expect(page).toHaveURL(/\/quick-recall\/prefixes$/);

  const options = page.getByTestId("option");
  await expect(options).toHaveCount(4);

  // Wrong: the explanation stays up, and the options are gone until it is read.
  const { right } = await current(page);
  const wrong = (right + 1) % 4;
  await options.nth(wrong).click();
  await expect(page.getByTestId("explanation")).toContainText("Why this is wrong");
  await expect(options).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Read this first/ })).toBeDisabled();
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(options.nth(wrong)).toBeDisabled();

  for (let i = 0; i < prefixes.length; i++) {
    await expect(page.getByTestId("progress")).toHaveText(`${i + 1} of ${prefixes.length}`);
    await options.nth((await current(page)).right).click();
    await expect(page.getByTestId("correct")).toBeVisible();
    await expect(page.getByTestId("correct")).toBeHidden();
  }
  await expect(page.getByText(`${prefixes.length - 1} / ${prefixes.length}`)).toBeVisible();

  await page.getByRole("button", { name: "Play again" }).click();
  await expect(page.getByTestId("progress")).toHaveText(`1 of ${prefixes.length}`);
});

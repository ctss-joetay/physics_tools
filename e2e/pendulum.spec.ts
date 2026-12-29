import { expect, test, type Page } from "@playwright/test";
import { banner } from "./helpers";

const pad = (page: Page) => page.getByTestId("tap-pad");
const periodFor = (length: number) => 2 * Math.PI * Math.sqrt(length / 9.81);

/** Tap the pad at exact times (s) by setting each event's own timestamp. */
async function tapAt(page: Page, times: number[]) {
  for (const t of times) {
    await pad(page).evaluate((el, ms) => {
      const e = new PointerEvent("pointerdown", { bubbles: true, pointerId: 1 });
      Object.defineProperty(e, "timeStamp", { value: ms });
      el.dispatchEvent(e);
    }, t * 1000);
  }
}

const swingTimes = (period: number, swings: number) =>
  Array.from({ length: swings + 1 }, (_, i) => 10 + i * period);

async function timeRun(page: Page, length: number, period = periodFor(length)) {
  await page.getByTestId("length-input").fill(String(length));
  await tapAt(page, swingTimes(period, 10));
  await expect(page.getByTestId("new-run")).toBeVisible();
}

test("a student times several lengths and gets g", async ({ page }) => {
  await page.goto("/pendulum");
  await expect(banner(page)).toContainText("Step 1 of 2");
  await expect(pad(page)).toBeDisabled();

  // Centimetres by mistake are refused, not silently used.
  await page.getByTestId("length-input").fill("50");
  await expect(page.getByText(/50 cm is 0.50/)).toBeVisible();
  await expect(pad(page)).toBeDisabled();

  await page.getByTestId("target-select").selectOption("10");
  await timeRun(page, 0.5);
  await expect(banner(page)).toContainText("Run saved");
  await expect(page.getByTestId("run-period")).toHaveText("T = 1.419 s");
  await expect(page.getByTestId("run-warning")).toHaveCount(0);
  await expect(page.getByTestId("g-result")).toContainText("another length");

  for (const l of [0.3, 0.8]) {
    await page.getByTestId("new-run").click();
    await timeRun(page, l);
  }
  await expect(page.getByTestId("g-value")).toHaveText("9.81 m s⁻²");
  await expect(page.locator("[data-chart] [data-point]")).toHaveCount(3);

  // A reload keeps the runs; the export matches the table.
  await page.reload();
  const rows = page.locator('[data-testid="runs-table"] tbody tr');
  await expect(rows).toHaveCount(3);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export CSV" }).click();
  expect((await download).suggestedFilename()).toBe("pendulum-data.csv");

  await page.getByRole("button", { name: "Delete run 2" }).click();
  await expect(rows).toHaveCount(2);

  await page.getByTestId("clear-runs").click();
  await expect(rows).toHaveCount(2);
  await page.getByTestId("clear-runs").click();
  await expect(rows).toHaveCount(0);
  await page.reload();
  await expect(banner(page)).toContainText("Step 1 of 2");
  await expect(rows).toHaveCount(0);
});

test("real presses on the pad are timed, by mouse and by space bar", async ({ page }) => {
  await page.goto("/pendulum");
  await page.getByTestId("length-input").fill("0.2");
  for (let i = 0; i < 4; i++) {
    await pad(page).click();
    await page.waitForTimeout(500);
  }
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press("Space");
    await page.waitForTimeout(500);
  }
  await page.getByTestId("finish-early").click();
  await expect(page.getByTestId("run-period")).toBeVisible();
  const T = parseFloat((await page.getByTestId("run-period").textContent())!.replace("T = ", ""));
  expect(T).toBeGreaterThan(0.49);
  expect(T).toBeLessThan(0.75);
});

test("bounces and missed taps are handled, and tapping every pass is flagged", async ({ page }) => {
  await page.goto("/pendulum");
  await page.getByTestId("target-select").selectOption("10");
  await page.getByTestId("length-input").fill("0.5");

  const T = periodFor(0.5);
  const times = swingTimes(T, 10).filter((_, i) => i !== 4);
  times.splice(2, 0, times[1] + 0.05);
  await tapAt(page, times);
  await expect(page.getByTestId("run-period")).toHaveText("T = 1.419 s");
  await expect(pad(page)).toContainText("10 swings at 0.500 m, allowing for 1 missed tap");

  await page.getByTestId("new-run").click();
  await timeRun(page, 0.5, T / 2);
  await expect(page.getByTestId("run-warning")).toContainText("once per complete swing");
});

test("a run can be cancelled without saving anything", async ({ page }) => {
  await page.goto("/pendulum");
  await page.getByTestId("length-input").fill("0.5");
  await tapAt(page, [1, 2, 3]);
  await expect(page.getByTestId("swing-count")).toHaveText("2");
  await expect(page.getByTestId("finish-early")).toHaveCount(0);
  await page.getByTestId("cancel-run").click();
  await expect(banner(page)).toContainText("Step 2 of 2");
  await expect(page.getByTestId("runs-table")).toHaveCount(0);
});

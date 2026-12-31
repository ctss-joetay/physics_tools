import path from "node:path";
import { expect, test } from "@playwright/test";
import { fitQuadratic, type Pt } from "../lib/fit";
import { G } from "../lib/motion";
import { banner } from "./helpers";

const drop = path.resolve(__dirname, "fixtures/out/drop.y4m");

test.use({
  launchOptions: {
    args: [
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
      `--use-file-for-fake-video-capture=${drop}`,
    ],
  },
});

/** The first complete fall in the run, and the half second or so after it lands. */
function firstFall<P extends Pt>(rows: P[]): { fall: P[]; after: P[] } {
  const bottom = Math.min(...rows.map((r) => r.s));
  let fall: P[] = [];
  for (let i = 1; i < rows.length; i++) {
    const falling = rows[i].s < rows[i - 1].s - 0.005;
    if (falling && rows[i].s > bottom + 0.03) fall.push(rows[i]);
    else {
      if (fall.length >= 8) return { fall, after: rows.slice(i, i + 15) };
      fall = [];
    }
  }
  return { fall, after: [] };
}

test("a dropped ball reads close to g, whatever the smoothing", async ({ page }) => {
  await page.goto("/live");
  await page.getByTestId("primary-action").click();
  await expect(banner(page)).toContainText("Ready", { timeout: 15_000 });
  // Smoothing only steadies the trail. Turned right up, it is easy to spot
  // below if it ever reaches the data again.
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("slider", { name: "Smoothing" }).fill("100");
  await page.getByTestId("primary-action").click(); // Start
  await expect(banner(page)).toContainText("Recording");
  await page.waitForTimeout(6500); // the clip is 3 s long, so at least one whole drop
  await page.getByTestId("primary-action").click(); // Stop
  await expect(banner(page)).toContainText("Done");

  await page.getByTestId("mass-input").fill("1");
  await expect(page.locator('[data-testid="data-table"] thead')).toContainText("Sum of kinetic and gravitational stores / J");
  const rows = await page
    .locator('[data-testid="data-table"] tbody tr')
    .evaluateAll((trs) =>
      trs.map((tr) => {
        const cells = [...tr.querySelectorAll("td")].map((td) => Number(td.textContent));
        return { t: cells[0], s: cells[2], total: cells[12] };
      }),
    );
  const { fall, after } = firstFall(rows);
  expect(fall.length, "no complete fall was recorded").toBeGreaterThanOrEqual(8);
  const t0 = fall[0].t;
  const fit = fitQuadratic(fall.map((p) => ({ t: p.t - t0, s: p.s })))!;
  expect(fit.a).toBeLessThan(-0.85 * G);
  expect(fit.a).toBeGreaterThan(-1.15 * G);
  // Within 3 mm of the curve on average: no kinks from a half-seen ball.
  const rms = Math.sqrt(
    fall.reduce((sum, p) => {
      const t = p.t - t0;
      return sum + (p.s - (fit.s0 + fit.u * t + (fit.a / 2) * t * t)) ** 2;
    }, 0) / fall.length,
  );
  expect(rms).toBeLessThan(0.003);
  // Energy is not lost before the landing: the total holds all the way down.
  for (const p of fall) {
    expect(p.total / fall[0].total).toBeGreaterThan(0.85);
    expect(p.total / fall[0].total).toBeLessThan(1.1);
  }
  // It lands and stops dead. A smoothed position is still catching up for a
  // few frames after the ball has stopped.
  expect(after.length).toBeGreaterThan(5);
  const heights = after.map((p) => p.s);
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(0.001);
});

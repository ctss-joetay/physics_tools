import { expect, test } from "@playwright/test";

test("home page lists the ready tools and links to them", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Physics Tools" })).toBeVisible();

  const kin = page.getByRole("link", { name: /Kinematics video tracker/ });
  const live = page.getByRole("link", { name: /Live motion tracker/ });
  await expect(kin).toBeVisible();
  await expect(live).toBeVisible();
  const pendulum = page.getByRole("link", { name: /Pendulum timer/ });
  await expect(pendulum).toBeVisible();

  await live.click();
  await expect(page).toHaveURL(/\/live$/);
  await expect(page.getByRole("heading", { name: "Live motion tracker" })).toBeVisible();

  await page.goto("/");
  await kin.click();
  await expect(page).toHaveURL(/\/kinematics$/);

  await page.goto("/");
  await pendulum.click();
  await expect(page).toHaveURL(/\/pendulum$/);
  await expect(page.getByRole("heading", { name: "Pendulum timer" })).toBeVisible();
});

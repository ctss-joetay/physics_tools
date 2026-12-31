import { expect, test } from "@playwright/test";

test("home page lists both ready tools and links to them", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Physics Tools" })).toBeVisible();

  const kin = page.getByRole("link", { name: /Kinematics video tracker/ });
  const live = page.getByRole("link", { name: /Live motion tracker/ });
  await expect(kin).toBeVisible();
  await expect(live).toBeVisible();

  await live.click();
  await expect(page).toHaveURL(/\/live$/);
  await expect(page.getByRole("heading", { name: "Live motion tracker" })).toBeVisible();

  await page.goto("/");
  await kin.click();
  await expect(page).toHaveURL(/\/kinematics$/);
});

test("QR code grows to a spotlight and shrinks back on the next click", async ({ page }) => {
  await page.goto("/");
  const small = page.getByRole("button", { name: "Enlarge QR code" });
  const large = page.getByRole("button", { name: "Shrink QR code" });
  const start = (await small.boundingBox())!;

  await small.click();
  // It must grow from the small code, not appear at full size.
  expect(
    await large.evaluate((el) => el.getAnimations().map((a) => (a as CSSTransition).transitionProperty)),
  ).toContain("transform");
  await expect(page.getByText("physics-tools.vercel.app")).toBeVisible();
  await expect.poll(async () => (await large.boundingBox())!.width).toBeGreaterThan(start.width * 4);

  await large.click();
  await expect(large).toBeHidden();
  await expect(small).toBeFocused();
  expect(await small.boundingBox()).toEqual(start);

  await small.click();
  await page.keyboard.press("Escape");
  await expect(large).toBeHidden();
});

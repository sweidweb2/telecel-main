import { test, expect } from "@playwright/test";
import { HOME, USE_CASES } from "../constants/text-pack";

test("homepage reasons and keyboard outcome destinations", async ({ page }) => {
  await page.goto("/");
  const reasons = page.locator(".home-reasons");
  for (const item of HOME.why.items)
    await expect(reasons).toContainText(item.copy);
  const button = page.locator(".outcome-list button").nth(2);
  await button.focus();
  await button.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  const region = page.locator(
    "#" + (await button.getAttribute("aria-controls")),
  );
  await expect(region).toContainText(HOME.outcomes.items[2].copy);
  await expect(region.getByRole("link")).toHaveAttribute(
    "href",
    "/use-cases#build-resilient-infrastructure",
  );
});

test("use cases point into the approved catalogue", async ({ page }) => {
  await page.goto("/use-cases");
  const links = page.locator("a.case-service");
  await expect(links).toHaveCount(
    Object.values(USE_CASES).flatMap((item) => item.services).length,
  );
  expect(
    await links.evaluateAll((items) =>
      items.every((item) =>
        item.getAttribute("href")?.startsWith("/services/"),
      ),
    ),
  ).toBe(true);
});

test("mobile outcomes can be opened by touch", async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  try {
    await page.goto("/");
    const button = page.locator(".outcome-list button").last();
    await button.tap();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await button.tap();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  } finally {
    await page.close();
  }
});

import { expect, test } from "@playwright/test";

test("service search reaches the exact description below the header", async ({
  page,
}) => {
  await page.goto("/services");
  const search = page.getByRole("textbox", { name: "Search services" });
  await search.fill("SDWAN");
  await expect(
    page.getByRole("search").getByRole("link", { name: /SD-WAN/ }),
  ).toBeVisible();
  await search.fill("no-such-service");
  await expect(page.getByRole("search").getByRole("status")).toContainText(
    "No matches",
  );
  await search.press("Escape");
  await expect(search).toHaveValue("");
  await search.fill("campaign");
  await page
    .getByRole("search")
    .getByRole("link", { name: /Campaign Management/ })
    .click();
  const target = page.locator(":target");
  await expect(target).toContainText("Campaign Management");
  await expect(target).toBeInViewport();
  await expect
    .poll(() =>
      target.evaluate(
        (el) =>
          el.getBoundingClientRect().top >=
          document.querySelector(".site-header")!.getBoundingClientRect()
            .bottom,
      ),
    )
    .toBe(true);
});

test("mobile service menu separates the hub link from the submenu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog");
  await expect(
    menu.getByRole("link", { name: "Services", exact: true }),
  ).toHaveAttribute("href", "/services");
  const toggle = menu.getByRole("button", { name: "Services submenu" });
  await toggle.click();
  await expect(menu.getByRole("link", { name: "Cybersecurity" })).toBeVisible();
  await toggle.click();
  await expect(menu.getByRole("link", { name: "Cybersecurity" })).toBeHidden();
});

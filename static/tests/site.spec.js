import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/about/", "/contact/", "/404.html"];

test("@functional navigation, styles and demonstration form", async ({
  page,
}) => {
  const moduleErrors = [];
  page.on("pageerror", (error) => moduleErrors.push(error.message));
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about\/$/);
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(248, 250, 252)",
  );
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(
    page.getByRole("button", { name: "Send message" }),
  ).toBeDisabled();
  await page.getByLabel("Email").fill("local@example.test");
  await page.getByLabel("Email").press("Enter");
  await expect(page).toHaveURL(/\/contact\/$/);
  expect(moduleErrors).toEqual([]);
});

for (const width of [375, 768, 1024, 1440, 1920]) {
  test(`@responsive ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("main")).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  });
}

for (const route of routes) {
  test(`@seo ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page).toHaveTitle(/ \| TNS$/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );
    await expect(
      page.locator('link[hreflang], link[rel="canonical"]'),
    ).toHaveCount(0);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  });

  test(`@a11y ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

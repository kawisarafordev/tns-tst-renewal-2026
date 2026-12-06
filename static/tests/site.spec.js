import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/about/",
  "/contact/",
  "/contact-thanks/",
  "/our-service/",
  "/our-products/",
  "/our-products/ict-function-test-fixture/",
  "/our-products/ict-function-test-fixture/demo/ict-6/",
  "/404.html",
];

test("@functional navigation, styles and demonstration form", async ({
  page,
}) => {
  const moduleErrors = [];
  page.on("pageerror", (error) => moduleErrors.push(error.message));
  await page.goto("/404.html");
  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { level: 1, name: "404 — Page not found" }),
  ).toBeVisible();
  await expect(main.getByRole("link", { name: /Return home/ })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(
    main.getByRole("link", { name: /Browse products/ }),
  ).toHaveAttribute("href", "/our-products/");

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Contact Us" })
    .click();
  await expect(page).toHaveURL(/\/contact\/$/);
  const submit = page.getByRole("button", { name: "Send message" });
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(
    page.getByRole("textbox", { name: "Name (required)", exact: true }),
  ).toBeFocused();

  await page
    .getByRole("textbox", { name: "Name (required)", exact: true })
    .fill("Test User");
  await page
    .getByRole("textbox", { name: "Phone (required)" })
    .fill("021234567");
  await page
    .getByRole("textbox", { name: "Email (required)" })
    .fill("test@example.test");
  await page
    .getByRole("textbox", { name: "Subject (required)" })
    .fill("Test inquiry");
  await page
    .getByRole("textbox", { name: "Message (required)" })
    .fill("Preview message");
  await submit.click();

  await expect(page).toHaveURL(/\/contact-thanks\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Thank you" }),
  ).toBeVisible();
  await page.getByRole("link", { name: /Return home/ }).click();
  await expect(page).toHaveURL(new URL("/", page.url()).href);
  expect(moduleErrors).toEqual([]);
});

for (const width of [375, 390, 639, 640, 767, 768, 1023, 1024, 1440, 1920]) {
  test(`@responsive ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("main")).toBeVisible();
      if (route === "/") {
        const hero = await page.locator(".hero").boundingBox();
        const grid = page.locator("#products .product-grid");
        const columns = await grid.evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").length,
        );
        expect(columns).toBe(width < 640 ? 1 : width < 1024 ? 2 : 4);
        const menu = page.getByRole("button", { name: "Menu", exact: true });
        const navigation = page.getByRole("navigation", { name: "Primary" });
        if (width < 768) {
          await expect(menu).toBeVisible();
          await expect(navigation).toBeHidden();
        } else {
          await expect(menu).toBeHidden();
          await expect(navigation).toBeVisible();
        }
        expect(hero.height).toBe(width >= 1024 ? 600 : 480);
        const logoImage = page.locator(".hero-logo");
        const logo = await logoImage.boundingBox();
        const mobile = width < 768;
        const logoWidth = mobile
          ? hero.width * 0.8
          : Math.min(hero.width * 0.84, 672);
        expect(logo.width).toBeCloseTo(logoWidth, 0);
        expect(logo.x).toBeCloseTo(
          mobile ? hero.x + (hero.width - logo.width) / 2 : hero.x,
          0,
        );
        expect(logo.y + logo.height / 2).toBeCloseTo(
          hero.y + hero.height / (mobile ? 2 : 4),
          0,
        );
        await expect(logoImage).toHaveCSS(
          "filter",
          mobile ? /drop-shadow\(/ : "none",
        );
      }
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
    const skipLink = page.getByRole("link", {
      name: "Skip to content / ข้ามไปยังเนื้อหาหลัก",
    });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

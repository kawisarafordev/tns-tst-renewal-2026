import { expect, test } from "@playwright/test";

test("@functional homepage carousel, images and links", async ({
  page,
  baseURL,
}) => {
  const failures = [];
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") failures.push(message.text());
  });
  page.on("requestfailed", (request) => {
    if (request.url().startsWith(baseURL)) {
      failures.push(request.url());
    }
  });
  page.on("response", (response) => {
    if (response.url().startsWith(baseURL) && !response.ok()) {
      failures.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto("/");
  const hero = page.getByRole("region", {
    name: "Manufacturing and engineering gallery",
  });
  const dots = hero.getByRole("tab");
  const logo = hero.locator(".hero-logo");
  await expect(dots).toHaveCount(5);
  await expect(hero.locator(".splide__arrow")).toHaveCount(0);
  await expect(logo).toHaveCount(1);
  const measureLogo = () =>
    logo.evaluate((image) => {
      const logoBounds = image.getBoundingClientRect();
      const heroBounds = image.parentElement.getBoundingClientRect();
      return {
        x: logoBounds.left - heroBounds.left,
        y: logoBounds.top - heroBounds.top,
        width: logoBounds.width,
        height: logoBounds.height,
      };
    });
  const bounds = await measureLogo();
  await page.waitForTimeout(3500);
  await expect(dots.first()).toHaveAttribute("aria-selected", "true");
  await expect(dots.nth(1)).toHaveAttribute("aria-selected", "true", {
    timeout: 4000,
  });

  const pause = hero.getByRole("button", { name: "Pause slideshow" });
  await pause.click();
  const resume = hero.getByRole("button", { name: "Resume slideshow" });
  await expect(resume).toBeVisible();

  await dots.nth(2).click();
  await expect(dots.nth(2)).toHaveAttribute("aria-selected", "true");
  expect(await measureLogo()).toEqual(bounds);
  await expect(hero.locator(".is-outgoing")).toHaveCount(0);
  await dots.nth(2).press("ArrowRight");
  await expect(dots.nth(3)).toBeFocused();
  await expect(dots.nth(3)).toHaveAttribute("aria-selected", "true");

  await expect(hero.locator(".is-outgoing")).toHaveCount(0);
  await page.waitForTimeout(5100);
  await expect(dots.nth(3)).toHaveAttribute("aria-selected", "true");
  await resume.click();
  await expect(dots.nth(4)).toHaveAttribute("aria-selected", "true", {
    timeout: 7000,
  });
  await expect(dots.first()).toHaveAttribute("aria-selected", "true", {
    timeout: 7000,
  });
  expect(await measureLogo()).toEqual(bounds);

  await expect(page.locator("#products .product-card")).toHaveCount(8);
  await expect(
    page.locator("#updates .product-card:not(.splide__slide--clone)"),
  ).toHaveCount(4);
  await page.locator("#products").scrollIntoViewIfNeeded();
  for (const image of await page.locator("#products img").all()) {
    await expect
      .poll(() => image.evaluate((node) => node.naturalWidth))
      .toBeGreaterThan(0);
  }
  expect(failures).toEqual([]);
});

test("@functional mobile menu and Back to Top", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  const toggle = page.getByRole("button", { name: "Menu", exact: true });
  await expect(nav).toBeHidden();
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(nav).toBeVisible();
  const landline = nav.getByRole("link", { name: "+66 (0) 2-162-0579" });
  const mobile = nav.getByRole("link", { name: "+66 (0) 86-212-8711" });
  await expect(landline).toBeInViewport();
  await expect(landline).toHaveAttribute("href", "tel:+6621620579");
  await expect(mobile).toBeInViewport();
  await expect(mobile).toHaveAttribute("href", "tel:+66862128711");
  await expect
    .poll(() =>
      page
        .locator(".site-navigation")
        .evaluate((element) =>
          Math.round(element.getBoundingClientRect().bottom),
        ),
    )
    .toBe(844);
  await expect(
    page.getByRole("button", { name: "Close menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();

  const top = page.getByRole("button", { name: "Back to top" });
  await expect(top).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(top).toBeVisible();
  await top.focus();
  await page.keyboard.press("Enter");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(top).toBeHidden();
  await expect(page.locator("[data-back-to-top-target]")).toBeFocused();
  const skipLink = page.getByRole("link", { name: /Skip to content/ });
  await expect(skipLink).not.toBeInViewport();
  await page.keyboard.press("Shift+Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
});

test("@functional reduced motion starts paused and returns to top", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const resume = page.getByRole("button", { name: "Resume slideshow" });
  await expect(resume).toBeVisible();
  await expect(page.getByRole("tab").first()).toHaveAttribute(
    "aria-selected",
    "true",
  );

  await page.evaluate(() => window.scrollTo(0, 450));
  const top = page.getByRole("button", { name: "Back to top" });
  await expect(top).toBeVisible();
  await top.click();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(top).toBeHidden();
  await expect(
    page.getByRole("link", { name: /Skip to content/ }),
  ).not.toBeInViewport();
});

test("@functional first slide and logo survive with JavaScript disabled", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto("/");
    await expect(page.locator(".hero-logo")).toBeVisible();
    const first = page.locator(".hero .splide__slide img").first();
    await expect(first).toBeVisible();
    expect(await first.evaluate((image) => image.naturalWidth)).toBeGreaterThan(
      0,
    );
    await expect(page.locator(".hero .splide__slide").nth(1)).toBeHidden();
    await expect(
      page.getByRole("navigation", { name: "Primary" }),
    ).toBeVisible();
  } finally {
    await page.close();
  }
});

test("@functional carousel skips a failed image", async ({ page }) => {
  await page.route(/mv-01[^/]*\.webp$/, (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("tab")).toHaveCount(4);
  await expect(
    page.locator(".hero .splide__slide").first().locator("img"),
  ).toHaveAttribute("src", /mv-02[^/]*\.webp$/);
});

for (const width of [390, 1024]) {
  test(`@functional product submenu matches the homepage at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    if (width < 768)
      await page.getByRole("button", { name: "Menu", exact: true }).click();

    const nav = page.getByRole("navigation", { name: "Primary" });
    const disclosure = nav.locator("[data-product-navigation]");
    const trigger = disclosure.locator("summary");
    const links = disclosure.locator("a");
    await expect(links.first()).toBeHidden();
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(links.first()).toBeVisible();

    const readLinks = (items) =>
      items.map((item) => ({
        name: (item.querySelector("h3") ?? item).textContent.trim(),
        url: item.href,
      }));
    expect(await links.evaluateAll(readLinks)).toEqual(
      await page.locator("#products .product-card a").evaluateAll(readLinks),
    );
    await page.keyboard.press("Tab");
    await expect(links.first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(links.first()).toBeHidden();
    await expect(trigger).toBeFocused();
  });
}

test("@functional desktop product submenu opens on hover", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  const products = nav.getByRole("link", { name: "Our Products", exact: true });
  const firstCategory = nav.locator("[data-product-navigation] a").first();

  await expect(firstCategory).toBeHidden();
  await products.hover();
  await expect(firstCategory).toBeVisible();
  await firstCategory.hover();
  await expect(firstCategory).toBeVisible();
  await nav.getByRole("link", { name: "Our Service" }).hover();
  await expect(firstCategory).toBeHidden();
  await products.hover();
  await expect(firstCategory).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(firstCategory).toBeHidden();
});

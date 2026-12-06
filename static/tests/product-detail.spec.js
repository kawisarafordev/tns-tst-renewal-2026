import { expect, test } from "@playwright/test";

test("@functional product detail gallery selects images and links to four related details", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/our-products/ict-function-test-fixture/page/2/");
  await page.getByRole("link", { name: "ICT #6 (Demo)" }).click();

  const main = page.getByRole("main");
  const title = main.getByRole("heading", { name: "ICT #6 (Demo)", level: 1 });
  const gallery = main.getByRole("region", { name: "Product images" });
  const image = gallery.locator("[data-gallery-main]");
  const thumbs = gallery.locator("[data-gallery-thumbnails]");
  const next = gallery.getByRole("button", { name: "Next thumbnails" });
  const previous = gallery.getByRole("button", { name: "Previous thumbnails" });

  await expect(title).toBeVisible();
  await expect(
    main.getByRole("heading", { level: 2, name: /Overview/ }),
  ).toBeVisible();
  const applications = main.getByRole("region", { name: /Applications/ });
  await expect(applications.getByRole("listitem")).toHaveCount(2);
  const specifications = main.getByRole("region", { name: /Specifications/ });
  await expect(specifications.getByRole("term")).toHaveCount(4);
  await expect(specifications.getByRole("definition").first()).toContainText(
    "In-circuit test fixture",
  );
  await expect(image).toHaveCSS("aspect-ratio", "1 / 1");
  await expect(thumbs.getByRole("link")).toHaveCount(7);
  await expect(thumbs.locator("img").first()).toHaveCSS(
    "aspect-ratio",
    "1 / 1",
  );
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(previous).toBeEnabled();
  await next.click();
  await expect(next).toBeDisabled();

  const seventh = thumbs.getByRole("link", { name: "View product image 7" });
  await seventh.press("Enter");
  await expect(seventh).toHaveAttribute("aria-current", "true");
  await expect(image).toHaveAttribute("src", /Product\+View\+7$/);
  await expect(image).toHaveAttribute("alt", "ICT #6 demo product, view 7");
  await expect
    .poll(() => image.evaluate((element) => element.naturalWidth))
    .toBe(800);
  await expect(main.getByRole("link", { name: /Contact Us/ })).toHaveAttribute(
    "href",
    "/contact/",
  );

  const related = main
    .getByRole("region", { name: "Related Products" })
    .getByRole("link");
  await expect(related).toHaveCount(4);
  const destinations = await related.evaluateAll((links) =>
    links.map((link) => link.href),
  );
  expect(new Set(destinations).size).toBe(4);

  const contact = main.getByRole("region", { name: "Contact Us" });
  await expect(
    contact.getByRole("link", { name: "Send an inquiry" }),
  ).toHaveAttribute("href", "/contact/");

  const wide = await gallery.boundingBox();
  expect((await title.boundingBox()).x).toBeGreaterThan(wide.x + wide.width);
  await page.setViewportSize({ width: 375, height: 850 });
  const narrow = await gallery.boundingBox();
  expect((await title.boundingBox()).y).toBeGreaterThanOrEqual(
    narrow.y + narrow.height,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );

  for (const destination of destinations) {
    const response = await page.goto(destination);
    expect(response.ok()).toBe(true);
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      /ICT #(7|8|9|10) \(Demo\)/,
    );
  }
});

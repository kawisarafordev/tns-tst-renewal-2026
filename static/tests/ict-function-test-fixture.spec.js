import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("@functional ICT category paginates the existing and demo products", async ({
  page,
}) => {
  await page.goto("/our-products/");
  await page
    .locator("main")
    .getByRole("link", { name: "ICT & Function Test Fixture" })
    .click();

  const category = "/our-products/ict-function-test-fixture/";
  await expect(page).toHaveURL(new URL(category, page.url()).href);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "ICT & Function Test Fixture",
    }),
  ).toBeVisible();

  const items = page.locator("main .product-card a");
  const pagination = page.getByRole("navigation", {
    name: "Product list pagination",
  });
  const productOrigin = "https://www.tns-tst.co.th/product/";

  await expect(items).toHaveCount(12);
  expect(
    await items.evaluateAll((links) =>
      links.slice(0, 8).map((link) => link.href),
    ),
  ).toEqual(
    [
      "function-test-1",
      "function-test-2",
      "function-test-3",
      "ict-1",
      "ict-2",
      "ict-3",
      "ict-4",
      "ict-5",
    ].map((slug) => `${productOrigin}${slug}/`),
  );
  await pagination.getByRole("link", { name: "Next" }).click();
  await expect(page).toHaveURL(new URL(`${category}page/2/`, page.url()).href);
  await expect(items).toHaveCount(12);
  await pagination.getByRole("link", { name: "Next" }).click();
  await expect(page).toHaveURL(new URL(`${category}page/3/`, page.url()).href);
  await expect(items).toHaveCount(4);
  await expect(pagination.getByRole("link", { name: "Next" })).toHaveCount(0);

  await items.getByRole("heading", { name: "ICT #15 (Demo)" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "ICT #15 (Demo)" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to product list" }).click();
  await expect(page).toHaveURL(new URL(category, page.url()).href);
});

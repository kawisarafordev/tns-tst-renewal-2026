import { expect, test } from "@playwright/test";

test("@functional Our Products lists the same eight category cards as Home", async ({
  page,
}) => {
  const cards = page.locator("#products .product-card a");
  const readCards = () =>
    cards.evaluateAll((links) =>
      links.map((link) => ({
        title: link.querySelector("h3").textContent.trim(),
        href: link.href,
        image: link.querySelector("img").src,
      })),
    );
  const menu = page.getByRole("navigation", { name: "Primary" });
  const products = menu.getByRole("link", {
    name: "Our Products",
    exact: true,
  });

  await page.goto("/");
  await expect(cards).toHaveCount(8);
  const homeCards = await readCards();
  await products.click();

  await expect(page).toHaveURL(/\/our-products\/$/);
  await expect(products).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("heading", { name: "Our Products", level: 1 }),
  ).toBeVisible();
  await expect(cards).toHaveCount(8);
  expect(await readCards()).toEqual(homeCards);
  await expect(page.locator("main > section")).toHaveCount(1);
});

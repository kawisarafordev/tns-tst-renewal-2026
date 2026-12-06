import { expect, test } from "@playwright/test";

test("@functional product categories are local and list every product with pagination", async ({
  page,
}) => {
  const categories = [
    ["assembly-jig-fixture", 14],
    ["router-jig-cutting-jig-soldering-jig-coating-jig", 22],
    ["dip-pallet-jig-solder-pallet-jig", 13],
    ["support-jig", 33],
    ["machine-parts-laser-cutting-parts", 20],
    ["shachihata-stamp-other-parts", 16],
    ["3d-design-center", 71],
  ];
  const pagination = page.getByRole("navigation", {
    name: "Product list pagination",
  });
  const cards = page.locator("main .product-card a");

  for (const [slug, total] of categories) {
    const route = `/our-products/${slug}/`;
    await page.goto("/our-products/");
    const categoryLink = page.locator(`main a[href="${route}"]`);
    const name = await categoryLink.getByRole("heading").textContent();
    await categoryLink.click();
    await expect(page).toHaveURL(new URL(route, page.url()).href);
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();

    const destinations = new Set();
    for (let offset = 0; offset < total; offset += 12) {
      await expect(cards).toHaveCount(Math.min(12, total - offset));
      const links = await cards.evaluateAll((items) =>
        items.map((item) => item.href),
      );
      for (const href of links) {
        expect(href).toMatch(/^https:\/\/www\.tns-tst\.co\.th\/product\//);
        destinations.add(href);
      }

      const next = pagination.getByRole("link", { name: "Next" });
      if (offset + 12 < total) {
        await next.click();
      } else {
        await expect(next).toHaveCount(0);
      }
    }
    expect(destinations.size).toBe(total);
  }
});

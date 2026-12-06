import { expect, test } from "@playwright/test";

test("@functional Our Service links locally and shares the homepage product updates", async ({
  page,
}) => {
  await page.goto("/");
  const productLinks = () =>
    page
      .getByRole("region", { name: "Products Update" })
      .locator(".product-card:not(.splide__slide--clone) a")
      .evaluateAll((links) =>
        links.map((link) => ({
          href: link.href,
          title: link.textContent.trim(),
        })),
      );
  const homeProducts = await productLinks();
  expect(homeProducts.length).toBeGreaterThan(0);

  const nav = page.getByRole("navigation", { name: "Primary" });
  const serviceLink = nav.getByRole("link", { name: "Our Service" });
  await serviceLink.click();
  await expect(page).toHaveURL(/\/our-service\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Our Service" }),
  ).toBeVisible();
  await expect(serviceLink).toHaveAttribute("aria-current", "page");
  const capabilities = page.getByRole("region", {
    name: "Engineering and manufacturing capabilities",
  });
  await expect(capabilities.getByRole("listitem")).toHaveCount(7);
  expect(await productLinks()).toEqual(homeProducts);
});

test("@functional product updates autoplay and loop one slide at a time", async ({
  page,
}) => {
  await page.goto("/our-service/");
  const updates = page.getByRole("region", { name: "Products Update" });
  const carousel = updates.locator(".is-initialized");
  const activeProduct = carousel.locator(
    ".splide__slide.is-active:not(.splide__slide--clone) h3",
  );
  const next = carousel.locator(".splide__arrow--next");
  const previous = carousel.locator(".splide__arrow--prev");

  await expect(activeProduct).toHaveText("Fixture #13");
  await expect(activeProduct).toHaveText("Fixture #12", { timeout: 5500 });
  await expect(carousel.locator(".splide__pagination")).toHaveCount(0);

  await carousel.getByRole("button", { name: "Pause product updates" }).click();
  await previous.click();
  await expect(activeProduct).toHaveText("Fixture #13");
  await previous.click();
  await expect(activeProduct).toHaveText("Soldering Pallet Jig #6");
  await next.click();
  await expect(activeProduct).toHaveText("Fixture #13");
});

test("@responsive product updates center the active card across breakpoints", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/our-service/");
  const track = page.locator("#updates .is-initialized .splide__track");
  const activeSlide = track.locator(
    ".splide__slide.is-active:not(.splide__slide--clone)",
  );

  for (const [width, cardsPerRow] of [
    [375, 1],
    [768, 2],
    [1440, 4],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() =>
        activeSlide.evaluate((slide) => {
          const card = slide.getBoundingClientRect();
          const track = slide.closest(".splide__track").getBoundingClientRect();
          const gap = parseFloat(getComputedStyle(slide).marginRight);
          return {
            cardsPerRow: Math.round((track.width + gap) / (card.width + gap)),
            centerOffset: Math.round(
              card.left + card.width / 2 - (track.left + track.width / 2),
            ),
          };
        }),
      )
      .toEqual({ cardsPerRow, centerOffset: 0 });
  }
});

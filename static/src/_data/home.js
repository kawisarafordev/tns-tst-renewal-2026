import { existsSync } from "node:fs";
import company from "./company.js";
import catalog from "./catalog.js";

const slides = [
  ["mv-01.webp", 1774, 887, "CNC tool machining a metal workpiece"],
  [
    "mv-02.webp",
    1774,
    887,
    "Machine spindle above circuit boards held in a jig",
  ],
  [
    "mv-03.webp",
    1774,
    887,
    "Open circuit board test fixture with rows of contact pins",
  ],
  ["mv-04.webp", 1672, 941, "Circuit board held beneath a vertical fixture"],
  ["mv-05.webp", 1774, 887, "Workholding jig with red toggle clamps"],
].flatMap(([file, width, height, alt]) => {
  const src = `/assets/images/mv/${file}`;
  return existsSync(new URL(`../assets/images/mv/${file}`, import.meta.url))
    ? [{ src, width, height, alt }]
    : [];
});

const updates = [
  ["Fixture #13", "fixture-13"],
  ["Fixture #12", "fixture-12"],
  ["Fixture #11", "fixture-11"],
  ["Soldering Pallet Jig #6", "soldering-pattet-jig-6"],
].map(([name, slug]) => ({
  name,
  url: new URL(`/product/${slug}/`, company.catalogUrl).href,
  image: catalog.productPlaceholder,
}));

export default { slides, categories: catalog.categories, updates };

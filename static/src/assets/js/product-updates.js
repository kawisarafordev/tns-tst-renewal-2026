import Splide from "@splidejs/splide";

export function initProductUpdates(carousel) {
  // Let Splide measure the flex layout from its first render.
  carousel.querySelector(".splide__list").classList.remove("product-grid");

  new Splide(carousel, {
    type: "loop",
    perPage: 1,
    focus: "center",
    gap: "var(--card-gap-mobile)",
    mediaQuery: "min",
    breakpoints: {
      640: { perPage: 2 },
      1024: { perPage: 4, gap: "var(--card-gap-desktop)" },
    },
    perMove: 1,
    autoplay: true,
    interval: 4000,
    arrows: true,
    pagination: false,
    pauseOnHover: true,
    pauseOnFocus: true,
    i18n: {
      play: "Resume product updates",
      pause: "Pause product updates",
    },
    reducedMotion: {
      speed: 0,
      autoplay: "pause",
    },
  }).mount();
}

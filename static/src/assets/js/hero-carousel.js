import Splide from "@splidejs/splide";

export async function initHeroCarousel(hero) {
  const images = [...hero.querySelectorAll(".splide__slide img")];
  await Promise.all(
    images.map(async (image) => {
      try {
        await image.decode();
      } catch {
        image.closest(".splide__slide").remove();
      }
    }),
  );

  const slides = [...hero.querySelectorAll(".splide__slide")];
  if (slides.length < 2) return;

  const carousel = new Splide(hero, {
    type: "fade",
    rewind: true,
    autoplay: true,
    interval: 5000,
    speed: 800,
    rewindSpeed: 800,
    arrows: false,
    pagination: true,
    paginationKeyboard: true,
    pauseOnHover: true,
    pauseOnFocus: true,
    drag: true,
    waitForTransition: true,
    i18n: { play: "Resume slideshow", pause: "Pause slideshow" },
    reducedMotion: {
      speed: 0,
      rewindSpeed: 0,
      autoplay: "pause",
    },
  });

  let outgoing;
  let fadeTimer;

  // Splide's fade emits "moved" before its CSS transition finishes.
  carousel.on("move", (_next, previous) => {
    clearTimeout(fadeTimer);
    outgoing?.classList.remove("is-outgoing");
    if (carousel.options.speed === 0) return;

    outgoing = slides[previous];
    outgoing.classList.add("is-outgoing");
    fadeTimer = window.setTimeout(() => {
      outgoing.classList.remove("is-outgoing");
    }, carousel.options.speed);
  });

  carousel.mount();
}

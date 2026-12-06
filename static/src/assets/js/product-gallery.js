export function initProductGallery(gallery) {
  const mainImage = gallery.querySelector("[data-gallery-main]");
  const strip = gallery.querySelector("[data-gallery-thumbnails]");
  let selected = strip.querySelector("[aria-current]");

  strip.addEventListener("click", (event) => {
    const thumbnail = event.target.closest("[data-gallery-thumbnail]");
    if (
      !thumbnail ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;

    event.preventDefault();
    if (selected === thumbnail) return;

    selected.removeAttribute("aria-current");
    thumbnail.setAttribute("aria-current", "true");
    selected = thumbnail;
    mainImage.alt = thumbnail.dataset.imageAlt;
    mainImage.src = thumbnail.href;
  });

  const controls = gallery.querySelector("[data-gallery-controls]");
  if (!controls) return;

  const previous = controls.querySelector("[data-gallery-prev]");
  const next = controls.querySelector("[data-gallery-next]");
  const updateControls = () => {
    previous.disabled = strip.scrollLeft <= 1;
    next.disabled =
      strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
  };

  const scroll = (direction) => {
    const [first, second] = strip.children;
    const step = second.offsetLeft - first.offsetLeft;
    const reducedMotion = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    strip.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  previous.addEventListener("click", () => scroll(-1));
  next.addEventListener("click", () => scroll(1));
  strip.addEventListener("scroll", updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(strip);
  controls.hidden = false;
  updateControls();
}

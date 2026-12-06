export function initContactMaps(embeds) {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;

        observer.unobserve(target);
        target.replaceChildren(target.querySelector("template").content);
        target.removeAttribute("data-map-pending");
      }
    },
    { rootMargin: "300px 0px" },
  );

  for (const embed of embeds) {
    embed.setAttribute("data-map-pending", "");
    observer.observe(embed);
  }
}

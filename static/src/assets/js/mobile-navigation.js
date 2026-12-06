export function initMobileNavigation(header) {
  const toggle = header.querySelector("[data-menu-toggle]");
  const nav = header.querySelector("#primary-navigation");
  const products = nav.querySelector("[data-product-navigation]");
  // Match Tailwind's default md variant used by the header CSS.
  const desktop = window.matchMedia("(width >= 48rem)");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
    nav.inert = !open && !desktop.matches;
    if (!open && products) products.open = false;
  }

  function updateLayout() {
    const focusedInNav = nav.contains(document.activeElement);
    const toggleFocused = document.activeElement === toggle;
    toggle.hidden = desktop.matches;
    setOpen(false);
    if (desktop.matches && toggleFocused) nav.querySelector("a").focus();
    if (!desktop.matches && focusedInNav) toggle.focus();
  }

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  products?.parentElement.addEventListener("pointerenter", (event) => {
    if (desktop.matches && event.pointerType === "mouse") products.open = true;
  });
  products?.parentElement.addEventListener("pointerleave", (event) => {
    if (
      desktop.matches &&
      event.pointerType === "mouse" &&
      !products.contains(document.activeElement)
    ) {
      products.open = false;
    }
  });
  document.addEventListener("focusin", (event) => {
    if (isOpen() && !nav.contains(event.target) && event.target !== toggle) {
      setOpen(false);
    }
  });
  document.addEventListener("click", (event) => {
    if (isOpen() && !header.contains(event.target)) {
      if (nav.contains(document.activeElement)) toggle.focus();
      setOpen(false);
    }
    if (products?.open && !products.contains(event.target))
      products.open = false;
  });
  products?.addEventListener("focusout", (event) => {
    if (desktop.matches && !products.contains(event.relatedTarget))
      products.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (products?.open) {
      products.open = false;
      if (products.contains(event.target))
        products.querySelector("summary").focus();
      event.preventDefault();
      return;
    }
    if (header.contains(event.target) && isOpen()) {
      setOpen(false);
      toggle.focus();
      event.preventDefault();
    }
  });

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link || desktop.matches) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    setOpen(false);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });

  desktop.addEventListener("change", updateLayout);
  updateLayout();
}

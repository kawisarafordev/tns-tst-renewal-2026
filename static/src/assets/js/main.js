import "../css/main.css";

const contactPreview = document.querySelector("[data-contact-preview]");
if (contactPreview) {
  contactPreview.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.assign(contactPreview.action);
  });
  contactPreview.querySelector('[type="submit"]').disabled = false;
}

const header = document.querySelector("[data-site-header]");
if (header) {
  import("./mobile-navigation.js").then(({ initMobileNavigation }) =>
    initMobileNavigation(header),
  );
}

const hero = document.querySelector("[data-hero-carousel]");
if (hero) {
  import("./hero-carousel.js").then(({ initHeroCarousel }) =>
    initHeroCarousel(hero),
  );
}

const productUpdates = document.querySelector("[data-product-updates]");
if (productUpdates) {
  import("./product-updates.js").then(({ initProductUpdates }) =>
    initProductUpdates(productUpdates),
  );
}

const productGallery = document.querySelector("[data-product-gallery]");
if (productGallery) {
  import("./product-gallery.js").then(({ initProductGallery }) =>
    initProductGallery(productGallery),
  );
}

const backToTop = document.querySelector("[data-back-to-top]");
if (backToTop) {
  import("./back-to-top.js").then(({ initBackToTop }) =>
    initBackToTop(backToTop),
  );
}

const mapEmbeds = document.querySelectorAll("[data-map-embed]");
if (mapEmbeds.length) {
  import("./contact-maps.js").then(({ initContactMaps }) =>
    initContactMaps(mapEmbeds),
  );
}

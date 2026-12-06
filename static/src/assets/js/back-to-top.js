import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export function initBackToTop(button) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const topTarget = document.querySelector("[data-back-to-top-target]");
  let scrollTween;
  let visible = false;

  function returnFocus() {
    if (document.activeElement === button)
      topTarget?.focus({ preventScroll: true });
  }

  function setVisible(show) {
    if (show === visible) return;
    visible = show;

    gsap.killTweensOf(button);
    if (show) button.hidden = false;
    if (!show && !scrollTween) returnFocus();
    button.tabIndex = show ? 0 : -1;
    button.style.pointerEvents = show ? "" : "none";

    gsap.to(button, {
      opacity: show ? 1 : 0,
      y: show ? 0 : 8,
      duration: reducedMotion.matches ? 0 : 0.2,
      onComplete: () => {
        if (!show && document.activeElement !== button) button.hidden = true;
      },
    });
  }

  gsap.set(button, { opacity: 0, y: 8 });
  ScrollTrigger.create({
    start: 300,
    end: "max",
    onUpdate: (trigger) => setVisible(trigger.scroll() >= 300),
    onRefresh: (trigger) => setVisible(trigger.scroll() >= 300),
  });

  function finishScroll() {
    scrollTween = undefined;
    if (!visible) {
      returnFocus();
      button.hidden = true;
    }
  }

  button.addEventListener("click", () => {
    scrollTween?.kill();
    if (reducedMotion.matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
      returnFocus();
      return;
    }

    scrollTween = gsap.to(window, {
      duration: 0.8,
      scrollTo: { y: 0, autoKill: true, onAutoKill: finishScroll },
      ease: "power2.inOut",
      overwrite: "auto",
      onComplete: finishScroll,
    });
  });
}

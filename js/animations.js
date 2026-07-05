/**
 * animations.js — PoskoInsight
 * Intersection Observer untuk trigger animasi scroll
 */
(function () {
  "use strict";

  // Reduced motion check
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  const SELECTORS = ".fade-up, .slide-in-left, .slide-in-right, .scale-up";
  const THRESHOLD = 0.15;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.dataset.delay;
        if (delay) {
          el.style.transitionDelay = delay + "ms";
        }
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    },
    {
      threshold: THRESHOLD,
      rootMargin: "0px 0px -10px 0px",
    },
  );

  // Observe semua elemen animasi
  document.querySelectorAll(SELECTORS).forEach((el) => observer.observe(el));
})();

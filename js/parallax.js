/**
 * PARALLAX EFFECT - SIMPLIFIED
 * Subtle parallax movement untuk depth effect
 * Kompatibel dengan scroll-reveal animation
 */

(function () {
  "use strict";

  let ticking = false;
  let scrollY = 0;

  // Cek apakah device prefer reduced motion
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    console.log("Parallax disabled: reduced motion preference detected");
    return;
  }

  // Update scroll position
  window.addEventListener(
    "scroll",
    () => {
      scrollY = window.pageYOffset;

      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true },
  );

  function updateParallax() {
    // Parallax slow - subtle movement (5% of scroll)
    const slowElements = document.querySelectorAll(".parallax--slow");
    slowElements.forEach((el) => {
      const offset = scrollY * 0.05;
      el.style.transform = `translateY(${offset}px)`;
    });

    // Parallax medium - moderate movement (8% of scroll)
    const mediumElements = document.querySelectorAll(".parallax--medium");
    mediumElements.forEach((el) => {
      const offset = scrollY * 0.08;
      el.style.transform = `translateY(${offset}px)`;
    });

    // Parallax fast - slightly more (12% of scroll)
    const fastElements = document.querySelectorAll(".parallax--fast");
    fastElements.forEach((el) => {
      const offset = scrollY * 0.12;
      el.style.transform = `translateY(${offset}px)`;
    });

    // Parallax cards - staggered subtle movement
    const cardElements = document.querySelectorAll(".parallax-card");
    cardElements.forEach((el, index) => {
      // Setiap card bergerak sedikit berbeda (sangat subtle)
      const baseSpeed = 0.04 + index * 0.01;
      const offset = scrollY * Math.min(baseSpeed, 0.08);
      el.style.transform = `translateY(${offset}px)`;
    });

    ticking = false;
  }

  // Jalankan sekali saat load
  updateParallax();
})();

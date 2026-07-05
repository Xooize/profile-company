/**
 * SCROLL REVEAL ANIMATION
 * Detects when elements enter viewport dan trigger opacity animation
 * Uses Intersection Observer untuk performance yang baik
 */

(function () {
  "use strict";

  // Check if Intersection Observer tersedia
  if (!window.IntersectionObserver) {
    console.warn("Intersection Observer tidak tersedia, skip scroll-reveal");
    return;
  }

  // Ambil semua elements dengan class scroll-reveal
  const revealElements = document.querySelectorAll(".scroll-reveal");

  if (!revealElements.length) {
    return;
  }

  // Intersection Observer options
  const observerOptions = {
    root: null, // viewport
    rootMargin: "0px 0px -50px 0px", // trigger saat element 50px dari bottom viewport
    threshold: 0, // trigger segera saat muncul
  };

  // Callback ketika element terlihat
  const observerCallback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Element masuk viewport → add class revealed
        entry.target.classList.add("revealed");
      } else {
        // Element keluar viewport → remove class (untuk effect ke belakang)
        entry.target.classList.remove("revealed");
      }
    });
  };

  // Buat observer
  const observer = new IntersectionObserver(observerCallback, observerOptions);

  // Observe semua elements
  revealElements.forEach((element) => {
    observer.observe(element);
  });

  // Cleanup on page unload (opsional tapi bagus practice)
  window.addEventListener("beforeunload", () => {
    observer.disconnect();
  });
})();

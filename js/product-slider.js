/**
 * product-slider.js - PoskoInsight
 * Hero showcase slider for Produk.html
 */
(function () {
  "use strict";

  const slider = document.getElementById("product-slider");
  const track = document.getElementById("product-slider-track");
  const dotsWrap = document.getElementById("product-slider-dots");
  const prevBtn = document.getElementById("product-slider-prev");
  const nextBtn = document.getElementById("product-slider-next");
  const tagEl = document.getElementById("product-slider-tag");
  const titleEl = document.getElementById("product-slider-title");
  const textEl = document.getElementById("product-slider-text");

  if (!slider || !track) return;

  const slides = Array.from(track.querySelectorAll(".product-slide"));
  const total = slides.length;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  let current = 0;
  let autoTimer = null;
  let touchStartX = 0;
  const AUTO_DELAY = 5000;
  const SWIPE_THRESHOLD = 50;

  function renderMeta(index) {
    const slide = slides[index];
    if (!slide) return;

    if (tagEl) tagEl.textContent = slide.dataset.slideTag || "";
    if (titleEl) titleEl.textContent = slide.dataset.slideTitle || "";
    if (textEl) textEl.textContent = slide.dataset.slideText || "";
  }

  function updateDots() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll(".product-slider__dot").forEach((dot, index) => {
      const isActive = index === current;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
      dot.setAttribute("tabindex", isActive ? "0" : "-1");
    });
  }

  function setSlide(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === current;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    renderMeta(current);
    updateDots();
  }

  function stopAuto() {
    if (!autoTimer) return;
    clearInterval(autoTimer);
    autoTimer = null;
  }

  function startAuto() {
    if (prefersReducedMotion || total < 2 || autoTimer) return;
    autoTimer = window.setInterval(() => setSlide(current + 1), AUTO_DELAY);
  }

  function resetAuto() {
    stopAuto();
    startAuto();
  }

  if (dotsWrap) {
    slides.forEach((slide, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "product-slider__dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute(
        "aria-label",
        `Tampilkan slide ${index + 1}: ${slide.dataset.slideTag || "Produk"}`,
      );
      dot.addEventListener("click", () => {
        setSlide(index);
        resetAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      setSlide(current - 1);
      resetAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      setSlide(current + 1);
      resetAuto();
    });
  }

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);
  slider.addEventListener("focusin", stopAuto);
  slider.addEventListener("focusout", startAuto);

  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSlide(current - 1);
      resetAuto();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      setSlide(current + 1);
      resetAuto();
    }
  });

  track.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true },
  );

  track.addEventListener(
    "touchend",
    (event) => {
      const diff = touchStartX - event.changedTouches[0].clientX;
      if (Math.abs(diff) < SWIPE_THRESHOLD) return;

      if (diff > 0) {
        setSlide(current + 1);
      } else {
        setSlide(current - 1);
      }

      resetAuto();
    },
    { passive: true },
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAuto();
    } else {
      startAuto();
    }
  });

  setSlide(0);
  startAuto();
})();

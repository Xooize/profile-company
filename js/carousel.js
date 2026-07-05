/**
 * carousel.js — PoskoInsight
 * Testimonial carousel: auto-slide, dots, arrow, swipe support
 */
(function () {
  'use strict';

  const track     = document.getElementById('testimonial-track');
  const dotsWrap  = document.getElementById('testimonial-dots');
  const prevBtn   = document.getElementById('testimonial-prev');
  const nextBtn   = document.getElementById('testimonial-next');

  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-slide');
  const total  = slides.length;
  let current  = 0;
  let autoTimer = null;
  const AUTO_DELAY = 4000;

  // ── Dots ──────────────────────────────────────────────────
  if (dotsWrap) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Testimoni ${i + 1}`);
      dot.setAttribute('role', 'listitem');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  function updateDots() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  // ── Go to slide ───────────────────────────────────────────
  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
  }

  // ── Arrow buttons ─────────────────────────────────────────
  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // ── Auto slide ────────────────────────────────────────────
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), AUTO_DELAY);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  function resetAuto() {
    stopAuto();
    startAuto();
  }

  startAuto();

  // Pause on hover
  const carousel = document.getElementById('testimonial-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
  }

  // ── Touch / Swipe ─────────────────────────────────────────
  let touchStartX = 0;
  let touchEndX   = 0;
  const SWIPE_THRESHOLD = 50;

  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetAuto();
    }
  }, { passive: true });

})();
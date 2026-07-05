/**
 * TEAM SECTION — Horizontal Drag Scroll + Flip Card
 * - Drag manual pakai mouse (desktop) dan touch (mobile), tanpa tombol panah.
 * - Klik/tap pada card men-toggle class "is-flipped" untuk efek flip 3D.
 * - Drag dan klik dibedakan lewat threshold jarak gerak, supaya drag kecil
 *   tidak salah ke-trigger sebagai klik.
 */
(function () {
  "use strict";

  var track = document.getElementById("team-track");
  if (!track) return;

  var cards = Array.prototype.slice.call(
    track.querySelectorAll("[data-flip-card]"),
  );

  /* ---------------------------------------------------------
     DRAG TO SCROLL (mouse + touch)
  --------------------------------------------------------- */
  var isPointerDown = false;
  var didDrag = false;
  var startX = 0;
  var startScrollLeft = 0;
  var DRAG_THRESHOLD = 6; // px — di bawah ini dianggap klik, bukan drag

  function onPointerDown(e) {
    isPointerDown = true;
    didDrag = false;
    startX = getPointerX(e);
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  }

  function onPointerMove(e) {
    if (!isPointerDown) return;
    var currentX = getPointerX(e);
    var delta = currentX - startX;

    if (Math.abs(delta) > DRAG_THRESHOLD) {
      didDrag = true;
    }

    // Hanya preventDefault saat benar-benar drag, supaya scroll vertikal
    // halaman (lewat touch) tetap jalan normal sebelum threshold terlewati.
    if (didDrag && e.cancelable) {
      e.preventDefault();
    }

    track.scrollLeft = startScrollLeft - delta;
  }

  function onPointerUp() {
    isPointerDown = false;
    track.classList.remove("is-dragging");
  }

  function getPointerX(e) {
    if (e.touches && e.touches.length) {
      return e.touches[0].clientX;
    }
    return e.clientX;
  }

  // Mouse events
  track.addEventListener("mousedown", onPointerDown);
  window.addEventListener("mousemove", onPointerMove);
  window.addEventListener("mouseup", onPointerUp);

  // Touch events
  track.addEventListener("touchstart", onPointerDown, { passive: true });
  track.addEventListener("touchmove", onPointerMove, { passive: false });
  track.addEventListener("touchend", onPointerUp);

  // Cegah drag gambar bawaan browser (ghost image saat drag foto)
  track.addEventListener("dragstart", function (e) {
    e.preventDefault();
  });

  /* ---------------------------------------------------------
     CLICK / TAP TO FLIP
  --------------------------------------------------------- */
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      // Kalau interaksi terakhir adalah drag (gerak > threshold),
      // jangan toggle flip — supaya drag tidak sengaja flip semua card
      // yang dilewati.
      if (didDrag) return;

      var alreadyFlipped = card.classList.contains("is-flipped");

      // Opsional: tutup card lain yang sedang terbuka, supaya hanya
      // satu card yang flipped dalam satu waktu (lebih rapi secara visual).
      cards.forEach(function (c) {
        if (c !== card) c.classList.remove("is-flipped");
      });

      card.classList.toggle("is-flipped", !alreadyFlipped);
    });

    // Aksesibilitas: bisa di-flip pakai keyboard (Enter / Space)
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("is-flipped");
      }
    });
  });
})();

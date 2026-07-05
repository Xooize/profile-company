/* ============================================================
   pricing.js — PoskoInsight
   Toggle bulanan/tahunan pada pricing card + accordion FAQ billing
   ============================================================ */
(function () {
  "use strict";

  /* ──────────────────────────────────────────
     BILLING TOGGLE
     Ganti angka harga sesuai siklus tagihan.
     Sumber harga: hardcode di sini — kalau harga resmi
     berubah, update PRICE_MONTHLY di bawah.
  ────────────────────────────────────────── */
  var PRICE_MONTHLY = 350000; // Rp/bulan
  var YEARLY_DISCOUNT = 0.2; // 20%

  var toggleWrap = document.querySelector(".billing-toggle");
  var toggleSwitch = document.getElementById("billing-toggle-switch");
  var amountEl = document.getElementById("pricing-amount");
  var periodEl = document.getElementById("pricing-period");
  var billedNoteEl = document.getElementById("pricing-billed-note");

  function formatRupiah(num) {
    return Math.round(num)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function renderPrice(isYearly) {
    if (!amountEl || !periodEl) return;

    if (isYearly) {
      var monthlyEquivalent = PRICE_MONTHLY * (1 - YEARLY_DISCOUNT);
      var yearlyTotal = monthlyEquivalent * 12;
      amountEl.textContent = formatRupiah(monthlyEquivalent);
      periodEl.textContent = "/ bulan";
      if (billedNoteEl) {
        billedNoteEl.textContent =
          "Ditagih Rp" + formatRupiah(yearlyTotal) + " / tahun";
        billedNoteEl.hidden = false;
      }
    } else {
      amountEl.textContent = formatRupiah(PRICE_MONTHLY);
      periodEl.textContent = "/ bulan";
      if (billedNoteEl) billedNoteEl.hidden = true;
    }
  }

  if (toggleWrap && toggleSwitch) {
    toggleSwitch.addEventListener("click", function () {
      var isYearly = !toggleWrap.classList.contains("is-yearly");
      toggleWrap.classList.toggle("is-yearly", isYearly);
      toggleSwitch.setAttribute("aria-checked", String(isYearly));

      // Sedikit animasi fade saat angka berubah
      if (amountEl) {
        amountEl.style.opacity = "0";
        setTimeout(function () {
          renderPrice(isYearly);
          amountEl.style.opacity = "1";
        }, 120);
      } else {
        renderPrice(isYearly);
      }
    });

    // Render awal (default: bulanan)
    renderPrice(false);
  }

  /* ──────────────────────────────────────────
     FAQ ACCORDION (sama pola dengan contact.js)
  ────────────────────────────────────────── */
  var faqItems = document.querySelectorAll("[data-faq-item]");

  faqItems.forEach(function (item) {
    var trigger = item.querySelector("[data-faq-trigger]");
    var answer = item.querySelector("[data-faq-answer]");
    if (!trigger || !answer) return;

    trigger.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      faqItems.forEach(function (otherItem) {
        if (otherItem === item) return;
        otherItem.classList.remove("is-open");
        var otherTrigger = otherItem.querySelector("[data-faq-trigger]");
        var otherAnswer = otherItem.querySelector("[data-faq-answer]");
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (isOpen) {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        answer.style.maxHeight = null;
      } else {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
})();

/* ============================================================
   contact.js — PoskoInsight
   Validasi form kontak (UI-only / dummy submit) + accordion FAQ
   ============================================================ */
(function () {
  "use strict";

  /* ──────────────────────────────────────────
     FORM VALIDASI (DUMMY SUBMIT)
     Belum terhubung ke server / Supabase.
     TODO: ganti handleSubmit() dengan fetch ke Supabase
     kalau fitur ini mau dibikin functional.
  ────────────────────────────────────────── */
  var form = document.getElementById("contact-form");
  if (form) {
    var successBox = document.getElementById("contact-form-success");

    var validators = {
      "cf-name": function (val) {
        return val.trim().length > 0;
      },
      "cf-email": function (val) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
      },
      "cf-topic": function (val) {
        return val.trim().length > 0;
      },
      "cf-message": function (val) {
        return val.trim().length >= 10;
      },
    };

    function setFieldState(input, isValid) {
      var field = input.closest(".contact-form__field");
      if (!field) return;
      field.classList.toggle("has-error", !isValid);
    }

    function validateField(input) {
      var validator = validators[input.id];
      if (!validator) return true;
      var isValid = validator(input.value);
      setFieldState(input, isValid);
      return isValid;
    }

    // Validasi real-time saat user selesai mengisi tiap field
    Object.keys(validators).forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      input.addEventListener("blur", function () {
        validateField(input);
      });
      input.addEventListener("input", function () {
        var field = input.closest(".contact-form__field");
        if (field && field.classList.contains("has-error")) {
          validateField(input);
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var allValid = true;
      Object.keys(validators).forEach(function (id) {
        var input = document.getElementById(id);
        if (!input) return;
        if (!validateField(input)) allValid = false;
      });

      if (!allValid) {
        var firstError = form.querySelector(".contact-form__field.has-error input, .contact-form__field.has-error select, .contact-form__field.has-error textarea");
        if (firstError) firstError.focus();
        if (successBox) successBox.hidden = true;
        return;
      }

      // ── DUMMY SUBMIT ──
      // Form belum terhubung ke backend apa pun. Ini cuma simulasi UI.
      var submitBtn = form.querySelector(".contact-form__submit");

if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.7";
}

var formData = new FormData(form);

fetch("../backend/contact.php", {
    method: "POST",
    body: formData
})
.then(function(response){
    return response.json();
})
.then(function(result){
    console.log(result);
    if(result.success){

        if(successBox){
            successBox.hidden = false;
            successBox.scrollIntoView({
                behavior:"smooth",
                block:"nearest"
            });
        }

        form.reset();

    }else{

        alert(result.message);

    }

})
.catch(function(){

    alert("Terjadi kesalahan saat mengirim data.");

})
.finally(function(){

    if(submitBtn){
        submitBtn.disabled = false;
        submitBtn.style.opacity = "";
    }

});
    });
  }

  /* ──────────────────────────────────────────
     FAQ ACCORDION
  ────────────────────────────────────────── */
  var faqItems = document.querySelectorAll("[data-faq-item]");

  faqItems.forEach(function (item) {
    var trigger = item.querySelector("[data-faq-trigger]");
    var answer = item.querySelector("[data-faq-answer]");
    if (!trigger || !answer) return;

    trigger.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      // Tutup semua item lain (accordion single-open)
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

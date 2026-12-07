/* ============================================================
   Kıyı Kavurma — script.js
   Mobil menü, kaydırma animasyonları ve form doğrulaması.
   Harici bağımlılık yok.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Mobil menü ---------- */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Bağlantıya tıklayınca menüyü kapat
    navMenu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    // Esc ile kapat
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* ---------- Kaydırınca beliren içerikler ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- İletişim formu doğrulaması ---------- */
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");

  var validators = {
    name: function (value) {
      if (!value.trim()) return "Lütfen adınızı yazın.";
      if (value.trim().length < 3) return "Ad en az 3 karakter olmalı.";
      return "";
    },
    email: function (value) {
      if (!value.trim()) return "Lütfen e-posta adresinizi girin.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
        return "Geçerli bir e-posta adresi girin (örnek: ad@site.com).";
      }
      return "";
    },
    topic: function (value) {
      if (!value) return "Lütfen bir konu seçin.";
      return "";
    },
    message: function (value) {
      if (!value.trim()) return "Lütfen mesajınızı yazın.";
      if (value.trim().length < 10) return "Mesajınız en az 10 karakter olmalı.";
      return "";
    }
  };

  function showError(fieldId, message) {
    var input = document.getElementById(fieldId);
    var errorEl = document.getElementById(fieldId + "-error");
    if (!input || !errorEl) return;

    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
      if (!input.getAttribute("aria-describedby")) {
        input.setAttribute("aria-describedby", fieldId + "-error");
      }
    } else {
      errorEl.textContent = "";
      errorEl.hidden = true;
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  function validateField(fieldId) {
    var input = document.getElementById(fieldId);
    if (!input) return true;
    var message = validators[fieldId] ? validators[fieldId](input.value) : "";
    showError(fieldId, message);
    return !message;
  }

  if (form) {
    var fieldIds = ["name", "email", "topic", "message"];

    // Yazarken hata temizleme (kullanıcı düzeltmeye başladığında)
    fieldIds.forEach(function (fieldId) {
      var input = document.getElementById(fieldId);
      if (!input) return;
      input.addEventListener("blur", function () { validateField(fieldId); });
      input.addEventListener("input", function () {
        var errorEl = document.getElementById(fieldId + "-error");
        if (errorEl && !errorEl.hidden) validateField(fieldId);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var allValid = true;
      var firstInvalid = null;

      fieldIds.forEach(function (fieldId) {
        var ok = validateField(fieldId);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = document.getElementById(fieldId);
        }
      });

      if (!allValid) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.className = "form-status";
          statusEl.style.background = "#fbeae8";
          statusEl.style.color = "#8c1d18";
          statusEl.style.border = "1px solid #e5b8b4";
          statusEl.textContent = "Lütfen işaretli alanları kontrol edin.";
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Backend yok: gönderimi taklit et, teşekkür mesajı göster.
      var nameValue = (document.getElementById("name").value || "").trim().split(/\s+/)[0];

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.className = "form-status is-success";
        statusEl.removeAttribute("style");
        statusEl.textContent =
          "Teşekkürler " + nameValue + "! Mesajınız bize ulaştı — en geç bir iş günü içinde dönüş yapacağız. ☕";
      }

      form.reset();
      fieldIds.forEach(function (fieldId) { showError(fieldId, ""); });
    });
  }
})();
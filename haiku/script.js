(function () {
  "use strict";

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  var form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var rules = {
    name: {
      test: function (v) { return v.trim().length >= 2; },
      message: "Lütfen adını yaz (en az 2 karakter)."
    },
    email: {
      test: function (v) { return EMAIL_RE.test(v.trim()); },
      message: "Geçerli bir e-posta adresi gir."
    },
    message: {
      test: function (v) { return v.trim().length >= 10; },
      message: "Mesajın en az 10 karakter olmalı."
    }
  };

  function setError(field, text) {
    var input = form.elements[field];
    var errorEl = document.getElementById(field + "-error");
    input.setAttribute("aria-invalid", text ? "true" : "false");
    errorEl.textContent = text || "";
  }

  function validateField(field) {
    var input = form.elements[field];
    var rule = rules[field];
    var ok = rule.test(input.value);
    setError(field, ok ? "" : rule.message);
    return ok;
  }

  Object.keys(rules).forEach(function (field) {
    form.elements[field].addEventListener("blur", function () {
      if (form.elements[field].value) {
        validateField(field);
      }
    });
    form.elements[field].addEventListener("input", function () {
      if (form.elements[field].getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var status = document.getElementById("form-status");
    var firstInvalid = null;

    Object.keys(rules).forEach(function (field) {
      var ok = validateField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = form.elements[field];
      }
    });

    if (firstInvalid) {
      status.textContent = "Lütfen işaretli alanları düzelt.";
      firstInvalid.focus();
      return;
    }

    status.textContent = "Teşekkürler! Mesajını aldık, en kısa sürede dönüş yapacağız.";
    form.reset();
    Object.keys(rules).forEach(function (field) {
      setError(field, "");
    });
  });
})();

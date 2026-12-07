(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Contact form validation (client-side only)
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");

  var rules = {
    name: function (v) {
      if (v.trim().length < 2) return "Lütfen adınızı yazın.";
    },
    email: function (v) {
      if (!v.trim()) return "E-posta adresi gerekli.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "Geçerli bir e-posta adresi girin.";
    },
    topic: function (v) {
      if (!v) return "Lütfen bir konu seçin.";
    },
    message: function (v) {
      if (v.trim().length < 10) return "Mesajınız en az 10 karakter olmalı.";
    }
  };

  function check(field) {
    var el = form.elements[field];
    var msg = rules[field](el.value) || "";
    document.getElementById(field + "-err").textContent = msg;
    el.classList.toggle("invalid", !!msg);
    if (msg) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
    return !msg;
  }

  Object.keys(rules).forEach(function (field) {
    var el = form.elements[field];
    el.addEventListener("blur", function () { check(field); });
    el.addEventListener("input", function () {
      if (el.classList.contains("invalid")) check(field);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    var firstBad = null;
    Object.keys(rules).forEach(function (field) {
      if (!check(field) && !firstBad) firstBad = form.elements[field];
    });
    if (firstBad) {
      firstBad.focus();
      return;
    }
    form.reset();
    status.textContent = "Teşekkürler! Mesajınız bize ulaştı, en kısa sürede dönüş yapacağız.";
  });
})();

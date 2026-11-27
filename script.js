"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  var form = document.getElementById("contact-form");
  if (!form) return;

  var feedback = document.getElementById("form-feedback");
  var fields = Array.from(form.querySelectorAll("input[required], textarea[required]"));

  function validateField(field) {
    var valid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!valid));
    return valid;
  }

  fields.forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.hasAttribute("aria-invalid")) validateField(field);
      if (feedback) feedback.textContent = "";
    });
    field.addEventListener("blur", function () {
      if (field.value.trim() !== "") validateField(field);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = null;
    var allValid = true;

    fields.forEach(function (field) {
      if (field.type === "text" || field.tagName === "TEXTAREA") {
        field.value = field.value.trim();
      }
      if (!validateField(field)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (!allValid) {
      feedback.textContent = "Please check the highlighted fields. Enter a valid email address and complete each required field.";
      firstInvalid.focus();
      return;
    }

    feedback.textContent = "Your entries look good. This demo does not send or save your message — please email hello@example.com directly.";
    form.reset();
    fields.forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });
  });
});

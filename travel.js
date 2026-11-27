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

  var search = document.getElementById("destination-search");
  var cards = Array.from(document.querySelectorAll(".destination-card"));
  var emptyState = document.getElementById("empty-state");

  if (search && emptyState) {
    search.addEventListener("input", function () {
      var query = search.value.trim().toLowerCase();
      var visibleCount = 0;

      cards.forEach(function (card) {
        var matches = card.dataset.destination.indexOf(query) !== -1;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      emptyState.hidden = visibleCount > 0;
    });
  }

  var form = document.getElementById("enquiry-form");
  if (!form) return;

  var feedback = document.getElementById("form-feedback");
  var fields = Array.from(form.querySelectorAll("input[required], select[required]"));

  function validateField(field) {
    var valid = field.checkValidity();
    var error = document.getElementById(field.id + "-error");
    field.setAttribute("aria-invalid", String(!valid));

    if (error) {
      if (!field.value.trim()) {
        error.textContent = "Please enter " + (field.id === "name" ? "your name." : field.id === "email" ? "your email address." : "a destination.");
      } else if (field.type === "email" && !valid) {
        error.textContent = "Enter an email address in the format name@example.com.";
      } else {
        error.textContent = "";
      }
    }

    return valid;
  }

  fields.forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.hasAttribute("aria-invalid")) validateField(field);
      feedback.textContent = "";
      feedback.classList.remove("is-error");
    });
    field.addEventListener("change", function () {
      if (field.hasAttribute("aria-invalid")) validateField(field);
      feedback.textContent = "";
      feedback.classList.remove("is-error");
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = null;
    var allValid = true;

    fields.forEach(function (field) {
      if (field.type === "text") field.value = field.value.trim();
      if (!validateField(field)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (!allValid) {
      feedback.textContent = "Please check the highlighted fields before sending.";
      feedback.classList.add("is-error");
      firstInvalid.focus();
      return;
    }

    feedback.textContent = "Thanks, " + form.elements.name.value + "! Your enquiry looks good. This demo doesn't send or save it.";
    feedback.classList.remove("is-error");
    form.reset();
    fields.forEach(function (field) {
      field.removeAttribute("aria-invalid");
      var error = document.getElementById(field.id + "-error");
      if (error) error.textContent = "";
    });
  });

  document.querySelectorAll("[data-select]").forEach(function (link) {
    link.addEventListener("click", function () {
      form.elements.destination.value = link.dataset.select;
    });
  });
});

"use strict";

// Minimal Day 1 script: keeps the footer copyright year current
// and updates the active navigation indicator when a link is selected.
document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const navLinks = document.querySelectorAll(".nav-list a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.removeAttribute("aria-current");
      });
      link.setAttribute("aria-current", "page");
    });
  });
});

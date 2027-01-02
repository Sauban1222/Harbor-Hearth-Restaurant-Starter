"use strict";

// Harbor & Hearth interactive enhancements:
// 1. Dynamic footer copyright year
// 2. Sticky header scroll state & hero entrance settle
// 3. Accessible mobile navigation toggle & scroll-spy active link
// 4. Quick reservation bar syncing into the full reservation form
// 5. Semantic menu category filter with live status updates
// 6. Client-side reservation form validation and confirmation preview
// 7. Gentle scroll reveal (respects prefers-reduced-motion)
document.addEventListener("DOMContentLoaded", function () {
  // 1. Keep footer year current
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky header scroll elevation & subtle hero image settle
  const siteHeader = document.querySelector(".site-header");
  const heroSection = document.getElementById("home");

  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
  }
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  if (heroSection) {
    window.requestAnimationFrame(function () {
      heroSection.classList.add("is-ready");
    });
  }

  // 3. Mobile navigation menu toggle & scroll-spy
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");
  const navLinks = document.querySelectorAll(".nav-list a");

  function setActiveNav(id) {
    navLinks.forEach(function (item) {
      if (item.getAttribute("href") === "#" + id) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        navToggle.getAttribute("aria-expanded") === "true" &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const targetId = (link.getAttribute("href") || "").replace("#", "");
      if (targetId) setActiveNav(targetId);
      setMenuOpen(false);
    });
  });

  if ("IntersectionObserver" in window) {
    const spySections = ["home", "menu", "about", "reservations", "contact"]
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    spySections.forEach(function (section) {
      spyObserver.observe(section);
    });

    window.addEventListener(
      "scroll",
      function () {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
          setActiveNav("contact");
        }
      },
      { passive: true }
    );
  }

  // Shared date helpers (local timezone YYYY-MM-DD)
  function formatLocalDate(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  const today = new Date();
  const maxDate = new Date(today.getTime());
  maxDate.setDate(maxDate.getDate() + 30);
  const minDateStr = formatLocalDate(today);
  const maxDateStr = formatLocalDate(maxDate);

  const defaultDate = new Date(today.getTime());
  if (defaultDate.getDay() === 1) {
    defaultDate.setDate(defaultDate.getDate() + 1);
  }
  const defaultDateStr = formatLocalDate(defaultDate);

  const quickDate = document.getElementById("quick-date");
  const bookingDate = document.getElementById("booking-date");

  [quickDate, bookingDate].forEach(function (input) {
    if (!input) return;
    input.min = minDateStr;
    input.max = maxDateStr;
    if (!input.value) input.value = defaultDateStr;
  });

  function validateReservationDate(dateVal) {
    if (!dateVal) {
      return "Please choose a reservation date.";
    }
    if (dateVal < minDateStr) {
      return "Please choose today or a future date.";
    }
    if (dateVal > maxDateStr) {
      return "Reservations are open up to 30 days in advance.";
    }
    const selectedDate = new Date(dateVal + "T12:00:00");
    if (selectedDate.getDay() === 1) {
      return "We are closed on Mondays. Please select Tuesday–Sunday.";
    }
    return "";
  }

  // 4. Quick-reservation bar -> validates date, then scrolls and pre-fills the full reservation form
  const quickBookForm = document.getElementById("quick-book-form");
  const quickBookError = document.getElementById("quick-book-error");

  if (quickDate) {
    quickDate.addEventListener("input", function () {
      if (quickBookError) quickBookError.textContent = "";
      quickDate.removeAttribute("aria-invalid");
    });
  }

  if (quickBookForm) {
    quickBookForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const quickTime = document.getElementById("quick-time");
      const quickGuests = document.getElementById("quick-guests");
      const bookingTime = document.getElementById("booking-time");
      const partySize = document.getElementById("party-size");
      const reservationsSection = document.getElementById("reservations");
      const guestName = document.getElementById("guest-name");

      const dateError = validateReservationDate(quickDate ? quickDate.value : "");
      if (dateError) {
        if (quickBookError) quickBookError.textContent = dateError;
        if (quickDate) {
          quickDate.setAttribute("aria-invalid", "true");
          quickDate.focus();
        }
        return;
      }

      if (quickBookError) quickBookError.textContent = "";
      if (quickDate) quickDate.removeAttribute("aria-invalid");

      if (quickDate && bookingDate && quickDate.value) {
        bookingDate.value = quickDate.value;
      }
      if (quickTime && bookingTime && quickTime.value) {
        bookingTime.value = quickTime.value;
      }
      if (quickGuests && partySize && quickGuests.value) {
        partySize.value = quickGuests.value;
      }

      if (reservationsSection) {
        reservationsSection.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      }
      if (guestName) {
        window.setTimeout(function () {
          guestName.focus();
        }, prefersReducedMotion ? 0 : 350);
      }
    });
  }

  // 5. Menu course filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll("[data-category]");
  const menuSubsections = document.querySelectorAll(".menu-subsection");
  const editorialMenuGrid = document.getElementById("editorial-menu-grid");
  const menuStatus = document.getElementById("menu-status");

  function applyMenuFilter(category) {
    let visibleCount = 0;

    menuItems.forEach(function (item) {
      const matches = category === "all" || item.dataset.category === category;
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (editorialMenuGrid) {
      const featuredVisible = editorialMenuGrid.querySelectorAll("[data-category]:not([hidden])").length;
      editorialMenuGrid.setAttribute("data-visible-count", String(featuredVisible));
    }

    menuSubsections.forEach(function (subsection) {
      const hasVisibleItem = subsection.querySelector("[data-category]:not([hidden])");
      subsection.hidden = !hasVisibleItem;
    });

    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    });

    if (menuStatus) {
      const noun = visibleCount === 1 ? "dish" : "dishes";
      menuStatus.textContent =
        category === "all"
          ? "Showing all " + visibleCount + " " + noun
          : "Showing " + visibleCount + " " + category + " " + noun;
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyMenuFilter(button.dataset.filter || "all");
    });
  });

  // 6. Reservation form validation and confirmation preview
  const bookingForm = document.getElementById("booking-form");
  const bookingConfirmation = document.getElementById("booking-confirmation");
  const confirmationSummary = document.getElementById("confirmation-summary");
  const confirmationDetails = document.getElementById("confirmation-details");
  const resetBookingBtn = document.getElementById("reset-booking");

  function setFieldError(field, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (field) {
      if (message) {
        field.setAttribute("aria-invalid", "true");
      } else {
        field.removeAttribute("aria-invalid");
      }
    }
  }

  function formatReadableTime(timeValue) {
    const parts = timeValue.split(":");
    const hour24 = Number(parts[0]);
    const minutes = parts[1] || "00";
    const suffix = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 || 12;
    return hour12 + ":" + minutes + " " + suffix;
  }

  const validatedFields = [
    ["guest-name", "guest-name-error"],
    ["guest-phone", "guest-phone-error"],
    ["guest-email", "guest-email-error"],
    ["booking-date", "booking-date-error"],
    ["booking-time", "booking-time-error"],
    ["party-size", "party-size-error"]
  ];

  function clearAllBookingErrors() {
    validatedFields.forEach(function (pair) {
      setFieldError(document.getElementById(pair[0]), pair[1], "");
    });
  }

  validatedFields.forEach(function (pair) {
    const el = document.getElementById(pair[0]);
    if (!el) return;
    const clearFn = function () {
      if (el.getAttribute("aria-invalid") === "true") {
        setFieldError(el, pair[1], "");
      }
    };
    el.addEventListener("input", clearFn);
    el.addEventListener("change", clearFn);
  });

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameField = document.getElementById("guest-name");
      const phoneField = document.getElementById("guest-phone");
      const emailField = document.getElementById("guest-email");
      const dateField = document.getElementById("booking-date");
      const timeField = document.getElementById("booking-time");
      const partyField = document.getElementById("party-size");
      const notesField = document.getElementById("booking-notes");
      const seatingInput = bookingForm.querySelector('input[name="seating"]:checked');

      let isValid = true;
      let firstInvalid = null;

      function markInvalid(field, errorId, message) {
        setFieldError(field, errorId, message);
        isValid = false;
        if (!firstInvalid) firstInvalid = field;
      }

      const nameVal = nameField ? nameField.value.trim() : "";
      if (nameVal.length < 2) {
        markInvalid(nameField, "guest-name-error", "Please enter your full name.");
      } else {
        setFieldError(nameField, "guest-name-error", "");
      }

      const phoneVal = phoneField ? phoneField.value.trim() : "";
      if (phoneVal.replace(/\D/g, "").length < 7) {
        markInvalid(phoneField, "guest-phone-error", "Please enter a valid phone number.");
      } else {
        setFieldError(phoneField, "guest-phone-error", "");
      }

      const emailVal = emailField ? emailField.value.trim() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        markInvalid(emailField, "guest-email-error", "Please enter a valid email address.");
      } else {
        setFieldError(emailField, "guest-email-error", "");
      }

      const dateVal = dateField ? dateField.value : "";
      const dateError = validateReservationDate(dateVal);
      if (dateError) {
        markInvalid(dateField, "booking-date-error", dateError);
      } else {
        setFieldError(dateField, "booking-date-error", "");
      }

      const timeVal = timeField ? timeField.value : "";
      if (!timeVal) {
        markInvalid(timeField, "booking-time-error", "Please select a seating time.");
      } else {
        setFieldError(timeField, "booking-time-error", "");
      }

      const partyVal = partyField ? partyField.value : "";
      if (!partyVal) {
        markInvalid(partyField, "party-size-error", "Please choose your party size.");
      } else {
        setFieldError(partyField, "party-size-error", "");
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const seatingVal = seatingInput ? seatingInput.value : "Dining Room";
      const notesVal = notesField ? notesField.value.trim() : "";
      const refCode = "HH-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      const guestLabel = partyVal === "1" ? "1 guest" : partyVal + " guests";

      if (confirmationSummary) {
        confirmationSummary.textContent =
          "Thank you, " + nameVal + ". Here is a summary of your request:";
      }

      if (confirmationDetails) {
        confirmationDetails.textContent = "";
        const rows = [
          ["Reference", refCode],
          ["Date", dateVal],
          ["Time", formatReadableTime(timeVal)],
          ["Party Size", guestLabel],
          ["Seating", seatingVal],
          ["Email", emailVal]
        ];
        if (notesVal) rows.push(["Notes", notesVal]);

        rows.forEach(function (pair) {
          const wrapper = document.createElement("div");
          wrapper.className = "fact-item";
          const dt = document.createElement("dt");
          dt.textContent = pair[0];
          const dd = document.createElement("dd");
          dd.textContent = pair[1];
          wrapper.appendChild(dt);
          wrapper.appendChild(dd);
          confirmationDetails.appendChild(wrapper);
        });
      }

      bookingForm.hidden = true;
      if (bookingConfirmation) {
        bookingConfirmation.hidden = false;
        bookingConfirmation.focus();
      }
    });
  }

  if (resetBookingBtn && bookingForm && bookingConfirmation) {
    resetBookingBtn.addEventListener("click", function () {
      bookingForm.reset();
      clearAllBookingErrors();
      if (bookingDate) bookingDate.value = defaultDateStr;
      bookingForm.hidden = false;
      bookingConfirmation.hidden = true;
      const nameField = document.getElementById("guest-name");
      if (nameField) nameField.focus();
    });
  }

  // 7. Gentle scroll reveal (only when motion is allowed)
  const revealTargets = document.querySelectorAll(".menu-card, .review-card, .pillar-tile");

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealTargets.length > 0) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
});

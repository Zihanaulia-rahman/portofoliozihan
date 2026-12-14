/**
 * Personal Portfolio Scripts - Zihan Aulia Rahman
 * Handles mobile navigation, sticky header state, active nav links,
 * subtle scroll reveal animations, and footer year.
 */

(function () {
  "use strict";

  // Enable progressive reveal styles only when JavaScript runs
  document.documentElement.classList.add("js-enabled");

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const revealItems = document.querySelectorAll(".reveal");
  const yearEl = document.getElementById("current-year");

  /* ---------------------------------------------------------
     1. Footer Current Year
  --------------------------------------------------------- */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------------------------------------------------------
     2. Mobile Navigation Toggle
  --------------------------------------------------------- */
  function closeMobileNav() {
    if (!primaryNav || !navToggle) return;
    primaryNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMobileNav();
      }
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", function (event) {
      if (header && !header.contains(event.target)) {
        closeMobileNav();
      }
    });
  }

  /* ---------------------------------------------------------
     3. Sticky Header Shadow & Active Nav Highlight
  --------------------------------------------------------- */
  function updateHeaderAndActiveNav() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }

    const scrollPosition = window.scrollY + 120;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(function (link) {
          const isMatch = link.getAttribute("href") === "#" + id;
          link.classList.toggle("active", isMatch);
        });
      }
    });
  }

  window.addEventListener("scroll", updateHeaderAndActiveNav, { passive: true });
  updateHeaderAndActiveNav();

  /* ---------------------------------------------------------
     4. Subtle Scroll Reveal Animation
  --------------------------------------------------------- */
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }
})();

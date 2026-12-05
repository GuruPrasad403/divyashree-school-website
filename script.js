/* Divyashree Educational Trust (R) — site interactions */
(function () {
  "use strict";

  /* Mobile hamburger menu */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".main-nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.textContent = open ? "✕" : "☰";
    });
  }

  /* Courses dropdown — tap support (mobile / touch) */
  var drop = document.querySelector(".has-drop");
  var toggle = document.querySelector(".drop-toggle");
  if (drop && toggle) {
    toggle.addEventListener("click", function (e) {
      /* On narrow screens (or touch), toggle the submenu instead of navigating */
      if (window.innerWidth <= 760) {
        e.preventDefault();
        var open = drop.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
    });
    document.addEventListener("click", function (e) {
      if (!drop.contains(e.target)) {
        drop.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Scroll-reveal (fade-in) */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* Back-to-top button */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 420) { toTop.classList.add("show"); }
      else { toTop.classList.remove("show"); }
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Footer year (kept in sync automatically; © text also printed in HTML) */
  var yr = document.getElementById("year");
  if (yr) { yr.textContent = new Date().getFullYear(); }
})();

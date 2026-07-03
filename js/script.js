(function () {
  "use strict";

  var CURRENT_YEAR = new Date().getFullYear();
  var page = document.body.getAttribute("data-page") || "";
  var isHome = page === "home";

  document.addEventListener("DOMContentLoaded", function () {
    window.scrollTo(0, 0);
    initLoader();
    initHeader();
    initMobileMenu();
    initScrollProgress();
    initReveal();
    initBackToTop();
    initNewsletter();
    initFooterYear();
    initActiveNav();
  });

  function initLoader() {
    var loader = document.querySelector("[data-app-loader]");
    if (!loader) return;
    var ring = loader.querySelector(".loader-ring-progress");
    var fill = loader.querySelector(".loader-progress-fill");
    var percentEl = loader.querySelector(".loader-percent");
    var circumference = 276.5;
    var start = Date.now();
    var duration = 1800;

    function tick() {
      var elapsed = Date.now() - start;
      var pct = Math.min(100, Math.round((elapsed / duration) * 100));
      if (ring) ring.style.strokeDashoffset = String(circumference - (circumference * pct) / 100);
      if (fill) fill.style.width = pct + "%";
      if (percentEl) percentEl.textContent = pct + "%";

      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(function () {
          loader.classList.add("fade-out");
        }, 250);
      }
    }

    requestAnimationFrame(tick);
  }

  function initHeader() {
    var header = document.querySelector(".header");
    if (!header) return;

    function update() {
      var scrolled = window.scrollY > 50;
      if (!isHome || scrolled) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    update();
    window.addEventListener("scroll", update);
  }

  function initMobileMenu() {
    var hamburger = document.querySelector(".hamburger");
    var mobileMenu = document.querySelector(".mobile-menu");
    if (!hamburger || !mobileMenu) return;
    var closeBtn = mobileMenu.querySelector(".mobile-menu-close");
    var links = mobileMenu.querySelectorAll("a");

    function open() {
      mobileMenu.classList.add("open");
      hamburger.innerHTML = "&#10005;";
    }
    function close() {
      mobileMenu.classList.remove("open");
      hamburger.innerHTML = "&#9776;";
    }

    hamburger.addEventListener("click", function () {
      if (mobileMenu.classList.contains("open")) close();
      else open();
    });
    if (closeBtn) closeBtn.addEventListener("click", close);
    links.forEach(function (link) {
      link.addEventListener("click", close);
    });
  }

  function initScrollProgress() {
    var bar = document.querySelector(".scroll-progress");
    if (!bar) return;

    function update() {
      var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var pct = height > 0 ? (winScroll / height) * 100 : 0;
      bar.style.width = pct + "%";
    }

    update();
    window.addEventListener("scroll", update);
  }

  function initReveal() {
    var elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initBackToTop() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;

    function update() {
      if (window.scrollY > 50) btn.classList.add("visible");
      else btn.classList.remove("visible");
    }

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    update();
    window.addEventListener("scroll", update);
  }

  function initFooterYear() {
    var el = document.querySelector("[data-current-year]");
    if (el) el.textContent = String(CURRENT_YEAR);
  }

  function initActiveNav() {
    var links = document.querySelectorAll(".nav-links a, .mobile-menu a");
    links.forEach(function (link) {
      if (link.getAttribute("data-page") === page) {
        link.classList.add("active");
      }
    });
  }

  var NEWSLETTER_STORAGE_KEY = "lakeview_newsletter_subscribers";

  function initNewsletter() {
    var form = document.querySelector("[data-newsletter-form]");
    if (!form) return;
    var errorEl = form.querySelector("[data-newsletter-error]");
    var button = form.querySelector("button[type='submit']");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.style.display = "none";
      }

      var emailInput = form.querySelector("input[name='email']");
      var email = (emailInput.value || "").trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errorEl) {
          errorEl.textContent = "Please enter a valid email address.";
          errorEl.style.display = "block";
        }
        return;
      }

      if (button) {
        button.disabled = true;
        button.textContent = "Joining\u2026";
      }

      setTimeout(function () {
        try {
          var existing = JSON.parse(localStorage.getItem(NEWSLETTER_STORAGE_KEY) || "[]");
          if (existing.indexOf(email) === -1) {
            existing.push(email);
            localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify(existing));
          }
          var wrapper = form.parentElement;
          var success = document.createElement("p");
          success.className = "newsletter-success";
          success.textContent = "Thank you for subscribing \u2014 watch your inbox for exclusive offers.";
          form.replaceWith(success);
        } catch (err) {
          if (errorEl) {
            errorEl.textContent = "Something went wrong. Please try again.";
            errorEl.style.display = "block";
          }
          if (button) {
            button.disabled = false;
            button.textContent = "Subscribe";
          }
        }
      }, 500);
    });
  }
})();

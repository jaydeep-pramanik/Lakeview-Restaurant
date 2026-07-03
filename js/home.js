(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initStatsCounter();
    initTestimonials();
    initFaq();
  });

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function initStatsCounter() {
    var grid = document.querySelector("[data-stats-grid]");
    if (!grid) return;
    var values = grid.querySelectorAll("[data-stat-value]");
    var started = false;

    function run() {
      if (started) return;
      started = true;
      values.forEach(function (el) {
        var target = parseFloat(el.getAttribute("data-target"));
        var decimals = parseInt(el.getAttribute("data-decimals"), 10) || 0;
        var duration = 1800;
        var start = null;

        function step(timestamp) {
          if (start === null) start = timestamp;
          var progress = Math.min((timestamp - start) / duration, 1);
          var eased = easeOutCubic(progress);
          var value = target * eased;
          el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString();
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = decimals > 0 ? target.toFixed(decimals) : Math.floor(target).toLocaleString();
        }

        requestAnimationFrame(step);
      });
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            run();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(grid);
  }

  var TESTIMONIALS = [
    {
      name: "Rahul S.",
      role: "Anniversary Dinner",
      quote: "Absolutely phenomenal experience. The lake view at sunset combined with the exquisite food made our evening perfect.",
      rating: 5,
    },
    {
      name: "Priya M.",
      role: "Family Celebration",
      quote: "From the warm welcome to the last bite of dessert, everything felt thoughtfully curated. Our new favorite spot in Bardoli.",
      rating: 5,
    },
    {
      name: "Aman K.",
      role: "Corporate Event",
      quote: "Hosted our team dinner here and the staff went above and beyond. The private dining setup by the lake was stunning.",
      rating: 5,
    },
    {
      name: "Sneha T.",
      role: "Date Night",
      quote: "Elegant ambiance, attentive service, and food that genuinely surprised us. Highly recommend the tasting menu.",
      rating: 4,
    },
  ];

  function starString(rating) {
    var full = "\u2605".repeat(rating);
    var empty = "\u2606".repeat(5 - rating);
    return full + empty;
  }

  function initTestimonials() {
    var carousel = document.querySelector("[data-testimonial-carousel]");
    if (!carousel) return;

    var quoteEl = carousel.querySelector("[data-testimonial-quote]");
    var nameEl = carousel.querySelector("[data-testimonial-name]");
    var roleEl = carousel.querySelector("[data-testimonial-role]");
    var starsEl = carousel.querySelector("[data-testimonial-stars]");
    var dotsEl = carousel.querySelector("[data-testimonial-dots]");
    var prevBtn = carousel.querySelector("[data-testimonial-prev]");
    var nextBtn = carousel.querySelector("[data-testimonial-next]");

    var index = 0;

    TESTIMONIALS.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.className = "testimonial-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Go to review " + (i + 1));
      dot.addEventListener("click", function () {
        goTo(i);
      });
      dotsEl.appendChild(dot);
    });

    function render() {
      var current = TESTIMONIALS[index];
      quoteEl.textContent = '"' + current.quote + '"';
      nameEl.textContent = current.name;
      roleEl.textContent = current.role;
      starsEl.textContent = starString(current.rating);
      var dots = dotsEl.querySelectorAll(".testimonial-dot");
      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === index);
      });
    }

    function goTo(i) {
      index = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
      render();
    }

    prevBtn.addEventListener("click", function () {
      goTo(index - 1);
    });
    nextBtn.addEventListener("click", function () {
      goTo(index + 1);
    });

    setInterval(function () {
      goTo(index + 1);
    }, 5000);

    render();
  }

  function initFaq() {
    var list = document.querySelector("[data-faq-list]");
    if (!list) return;
    var items = list.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      var question = item.querySelector(".faq-question");
      question.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        items.forEach(function (i) {
          i.classList.remove("open");
        });
        if (!isOpen) item.classList.add("open");
      });
    });
  }
})();

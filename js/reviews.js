(function () {
  "use strict";

  var STORAGE_KEY = "lakeview_submitted_reviews";

  var FALLBACK_REVIEWS = [
    { name: "Rahul S.", rating: 5, text: "Absolutely phenomenal experience. The lake view at sunset combined with the exquisite Paneer Lababdar made our evening perfect." },
    { name: "Priya D.", rating: 5, text: "The ambiance is incredibly luxurious. Five-star service and the staff is extremely attentive. Best Italian food in Bardoli." },
    { name: "Amit K.", rating: 4, text: "Great place for family dinners. The ambiance is peaceful and the sizzlers are highly recommended." },
    { name: "Sneha M.", rating: 5, text: "We hosted our anniversary dinner here. The private dining setup was magical. Highly recommend The Lakeview." },
    { name: "Vikram J.", rating: 5, text: "Stunning interiors and equally matched by the food quality. A must-visit if you are in Bardoli." },
  ];

  function loadSubmittedReviews() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function starString(rating) {
    return "\u2605".repeat(rating) + "\u2606".repeat(5 - rating);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var averageEl = document.querySelector("[data-review-average]");
    var countEl = document.querySelector("[data-review-count]");
    var activeStarsEl = document.querySelector("[data-active-stars]");
    var activeTextEl = document.querySelector("[data-active-text]");
    var activeNameEl = document.querySelector("[data-active-name]");
    var dotsEl = document.querySelector("[data-review-dots]");
    var gridEl = document.querySelector("[data-reviews-grid]");
    var form = document.querySelector("[data-review-form]");
    var successEl = document.querySelector("[data-review-success]");
    var errorEl = document.querySelector("[data-review-error]");
    var submitBtn = document.querySelector("[data-review-submit]");

    if (!averageEl || !gridEl) return;

    var submittedReviews = loadSubmittedReviews();
    var currentIndex = 0;
    var intervalId = null;

    function getReviews() {
      return submittedReviews.length > 0
        ? submittedReviews.concat(FALLBACK_REVIEWS)
        : FALLBACK_REVIEWS;
    }

    function renderAll() {
      var reviews = getReviews();
      var average = reviews.length > 0
        ? (reviews.reduce(function (sum, r) { return sum + r.rating; }, 0) / reviews.length).toFixed(1)
        : "5.0";

      averageEl.textContent = average;
      countEl.textContent = "Based on " + (450 + reviews.length) + "+ reviews";

      renderFeatured(reviews);
      renderDots(reviews);
      renderGrid(reviews);
    }

    function renderFeatured(reviews) {
      var active = reviews[currentIndex] || reviews[0];
      if (!active) return;
      activeStarsEl.textContent = starString(active.rating);
      activeTextEl.textContent = '"' + active.text + '"';
      activeNameEl.textContent = "- " + active.name;
    }

    function renderDots(reviews) {
      dotsEl.innerHTML = "";
      reviews.slice(0, 8).forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.style.width = "10px";
        dot.style.height = "10px";
        dot.style.borderRadius = "50%";
        dot.style.border = "none";
        dot.style.cursor = "pointer";
        dot.style.backgroundColor = i === currentIndex ? "var(--color-brand-gold)" : "#ddd";
        dot.addEventListener("click", function () {
          currentIndex = i;
          renderFeatured(getReviews());
          renderDots(getReviews());
        });
        dotsEl.appendChild(dot);
      });
    }

    function renderGrid(reviews) {
      gridEl.innerHTML = "";
      reviews.slice(0, 6).forEach(function (rev) {
        var card = document.createElement("div");
        card.className = "reveal active";
        card.style.backgroundColor = "var(--color-white)";
        card.style.padding = "30px";
        card.style.borderRadius = "8px";
        card.style.boxShadow = "0 5px 15px rgba(0,0,0,0.05)";
        card.innerHTML =
          '<div class="review-stars" style="font-size: 1.2rem; margin-bottom: 15px;">' + starString(rev.rating) + '</div>' +
          '<p style="font-style: italic; margin-bottom: 20px; color: var(--color-text-main);">"' + rev.text + '"</p>' +
          '<h4 style="font-family: var(--font-sans); font-size: 1rem; color: var(--color-brand-green);">- ' + rev.name + '</h4>';
        gridEl.appendChild(card);
      });
    }

    function restartInterval() {
      if (intervalId) clearInterval(intervalId);
      intervalId = setInterval(function () {
        var reviews = getReviews();
        currentIndex = (currentIndex + 1) % reviews.length;
        renderFeatured(reviews);
        renderDots(reviews);
      }, 5000);
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        errorEl.style.display = "none";
        errorEl.textContent = "";

        var formData = new FormData(form);
        var name = String(formData.get("name") || "").trim();
        var text = String(formData.get("text") || "").trim();
        var rating = Number(formData.get("rating"));

        if (!name || !text) {
          errorEl.textContent = "Please fill in all fields.";
          errorEl.style.display = "block";
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting\u2026";

        setTimeout(function () {
          submittedReviews = [{ name: name, rating: rating, text: text }].concat(submittedReviews);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(submittedReviews));
          currentIndex = 0;
          renderAll();
          restartInterval();

          form.style.display = "none";
          successEl.style.display = "block";

          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Review";
        }, 500);
      });
    }

    renderAll();
    restartInterval();
  });
})();

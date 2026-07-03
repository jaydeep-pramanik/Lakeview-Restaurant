(function () {
  "use strict";

  var CATEGORIES = ["All", "Food", "Restaurant", "Interior", "Outdoor", "Lake View", "Celebration"];
  var IMAGES = [
    { src: "/hero-bg.png", cat: "Interior" },
    { src: "/interior.png", cat: "Restaurant" },
    { src: "/food-1.png", cat: "Food" },
    { src: "/food-2.png", cat: "Food" },
    { src: "/lake-view.png", cat: "Lake View" },
    { src: "/interior.png", cat: "Interior" },
    { src: "/hero-bg.png", cat: "Celebration" },
    { src: "/lake-view.png", cat: "Outdoor" },
    { src: "/food-1.png", cat: "Food" },
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var categoriesEl = document.querySelector("[data-gallery-categories]");
    var gridEl = document.querySelector("[data-gallery-grid]");
    var lightbox = document.querySelector("[data-lightbox]");
    var lightboxImg = document.querySelector("[data-lightbox-img]");
    var lightboxClose = document.querySelector("[data-lightbox-close]");
    if (!categoriesEl || !gridEl) return;

    var activeCat = "All";

    function renderCategories() {
      categoriesEl.innerHTML = "";
      CATEGORIES.forEach(function (cat) {
        var btn = document.createElement("button");
        btn.textContent = cat;
        btn.className = "btn " + (activeCat === cat ? "btn-primary" : "btn-outline");
        btn.style.padding = "6px 16px";
        btn.style.borderRadius = "30px";
        btn.style.fontSize = "0.8rem";
        btn.addEventListener("click", function () {
          activeCat = cat;
          renderCategories();
          renderGrid();
        });
        categoriesEl.appendChild(btn);
      });
    }

    function renderGrid() {
      var filtered = IMAGES.filter(function (img) {
        return activeCat === "All" || img.cat === activeCat;
      });

      gridEl.innerHTML = "";
      if (filtered.length === 0) {
        var empty = document.createElement("p");
        empty.style.textAlign = "center";
        empty.style.width = "100%";
        empty.style.color = "var(--color-text-muted)";
        empty.textContent = "More images coming soon.";
        gridEl.appendChild(empty);
        return;
      }

      filtered.forEach(function (img) {
        var item = document.createElement("div");
        item.className = "gallery-item reveal active";
        var imageEl = document.createElement("img");
        imageEl.src = img.src;
        imageEl.alt = img.cat;
        item.appendChild(imageEl);
        item.addEventListener("click", function () {
          openLightbox(img.src);
        });
        gridEl.appendChild(item);
      });
    }

    function openLightbox(src) {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightbox.classList.add("open");
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("open");
    }

    if (lightbox) {
      lightbox.addEventListener("click", closeLightbox);
    }
    if (lightboxClose) {
      lightboxClose.addEventListener("click", function (e) {
        e.stopPropagation();
        closeLightbox();
      });
    }
    if (lightboxImg) {
      lightboxImg.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    }

    renderCategories();
    renderGrid();
  });
})();

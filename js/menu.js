(function () {
  "use strict";

  var CATEGORIES = ["All", "Starters", "Soups", "Punjabi", "Chinese", "Italian", "Mexican", "Pizza", "Sandwich", "Sizzlers", "Desserts", "Mocktails", "Beverages"];
  var MENU_ITEMS = [
    { id: 1, category: "Starters", name: "Paneer Tikka", price: "\u20b9350", desc: "Charcoal grilled cottage cheese marinated in spices." },
    { id: 2, category: "Starters", name: "Hara Bhara Kebab", price: "\u20b9320", desc: "Spinach and peas patties." },
    { id: 3, category: "Soups", name: "Tomato Basil Soup", price: "\u20b9220", desc: "Classic rich tomato soup with fresh basil." },
    { id: 4, category: "Punjabi", name: "Dal Makhani", price: "\u20b9380", desc: "Black lentils slow-cooked overnight with butter and cream." },
    { id: 5, category: "Punjabi", name: "Paneer Lababdar", price: "\u20b9420", desc: "Cottage cheese in a rich tomato and onion gravy." },
    { id: 6, category: "Chinese", name: "Hakka Noodles", price: "\u20b9290", desc: "Wok-tossed noodles with fresh vegetables." },
    { id: 7, category: "Chinese", name: "Manchurian Dry", price: "\u20b9310", desc: "Vegetable dumplings in spicy soy sauce." },
    { id: 8, category: "Italian", name: "Penne Alfredo", price: "\u20b9450", desc: "Pasta in rich creamy cheese sauce." },
    { id: 9, category: "Mexican", name: "Loaded Nachos", price: "\u20b9380", desc: "Tortilla chips with cheese sauce and jalapenos." },
    { id: 10, category: "Pizza", name: "Margherita Pizza", price: "\u20b9450", desc: "Classic tomato, fresh basil, and mozzarella." },
    { id: 11, category: "Sandwich", name: "Bombay Club Sandwich", price: "\u20b9250", desc: "Triple layered sandwich with potatoes, tomatoes, and mint chutney." },
    { id: 12, category: "Sizzlers", name: "Paneer Shashlik", price: "\u20b9550", desc: "Sizzling paneer with vegetables and rice/noodles." },
    { id: 13, category: "Desserts", name: "Tiramisu", price: "\u20b9300", desc: "Coffee-flavored Italian dessert." },
    { id: 14, category: "Desserts", name: "Sizzling Brownie", price: "\u20b9320", desc: "Hot brownie with vanilla ice cream on a sizzler plate." },
    { id: 15, category: "Mocktails", name: "Blue Lagoon", price: "\u20b9200", desc: "Refreshing mocktail with blue curacao and citrus." },
    { id: 16, category: "Beverages", name: "Cold Coffee", price: "\u20b9180", desc: "Classic blended cold coffee." },
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var categoriesEl = document.querySelector("[data-menu-categories]");
    var gridEl = document.querySelector("[data-menu-grid]");
    var searchEl = document.querySelector("[data-menu-search]");
    if (!categoriesEl || !gridEl || !searchEl) return;

    var activeCat = "All";
    var search = "";

    function renderCategories() {
      categoriesEl.innerHTML = "";
      CATEGORIES.forEach(function (cat) {
        var btn = document.createElement("button");
        btn.textContent = cat;
        btn.className = "btn " + (activeCat === cat ? "btn-primary" : "btn-outline");
        btn.style.padding = "6px 14px";
        btn.style.borderRadius = "30px";
        btn.style.fontSize = "0.8rem";
        btn.style.whiteSpace = "nowrap";
        btn.addEventListener("click", function () {
          activeCat = cat;
          renderCategories();
          renderGrid();
        });
        categoriesEl.appendChild(btn);
      });
    }

    function renderGrid() {
      var filtered = MENU_ITEMS.filter(function (item) {
        return (activeCat === "All" || item.category === activeCat) &&
          item.name.toLowerCase().indexOf(search.toLowerCase()) !== -1;
      });

      gridEl.innerHTML = "";
      if (filtered.length === 0) {
        var empty = document.createElement("p");
        empty.style.gridColumn = "1 / -1";
        empty.style.textAlign = "center";
        empty.style.color = "var(--color-text-muted)";
        empty.textContent = "No dishes found.";
        gridEl.appendChild(empty);
        return;
      }

      filtered.forEach(function (item) {
        var card = document.createElement("div");
        card.className = "reveal active";
        card.style.backgroundColor = "var(--color-white)";
        card.style.padding = "25px";
        card.style.borderRadius = "8px";
        card.style.boxShadow = "0 5px 15px rgba(0,0,0,0.05)";
        card.innerHTML =
          '<div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px;">' +
          '<h3 style="font-size: 1.2rem; margin: 0;">' + item.name + '</h3>' +
          '<span style="color: var(--color-brand-gold); font-weight: bold; font-size: 1.1rem;">' + item.price + '</span>' +
          '</div>' +
          '<p style="color: var(--color-text-muted); font-size: 0.9rem; margin: 0;">' + item.desc + '</p>';
        gridEl.appendChild(card);
      });
    }

    searchEl.addEventListener("input", function (e) {
      search = e.target.value;
      renderGrid();
    });

    renderCategories();
    renderGrid();
  });
})();

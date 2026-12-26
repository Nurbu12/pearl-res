/**
 * Pearl Restaurant and Guest House - Editable Menu Data & Filter
 * -------------------------------------------------------------------------
 * Add, edit, or remove items directly in MENU_ITEMS below.
 * Prices are intentionally placeholders until confirmed by management.
 * Renders safely using DOM APIs (textContent) — no unsafe innerHTML.
 */
(function () {
  "use strict";

  const MENU_ITEMS = [
    {
      id: "breakfast-platter",
      name: "Breakfast Platter",
      category: "breakfast",
      diet: "non-veg",
      featured: true,
      price: "Price on request",
      description: "Toast, omelette, golden pancakes with syrup, roasted vegetables, sausages, and tea/coffee.",
      image: "images/food/breakfast-platter.webp",
      alt: "Breakfast platter with toast, omelette, pancakes, vegetables, sausages and a cup of tea"
    },
    {
      id: "dining-spread",
      name: "Signature Sharing Table",
      category: "mains",
      diet: "non-veg",
      featured: true,
    
      description: "Group dining favorites featuring fried momos, noodles, chilli specials, rice bowls, and wood-style slices.",
      image: "images/food/dining-spread.webp",
      alt: "Dining table spread with fried momos, chowmein, rice bowls, chilli dish, and pizza"
    },
    {
      id: "signature-mocktails",
      name: "Signature Mocktails",
      category: "beverages",
      diet: "veg",
      featured: true,
      
      description: "Refreshing house mocktails garnished with citrus and fresh mint.",
      image: "images/food/signature-mocktails.webp",
      alt: "Two refreshing blue and citrus-mint mocktails garnished with lemon and mint"
    },
    {
      id: "veg-starter-placeholder",
      name: "[Vegetarian Starter Name]",
      category: "starters",
      diet: "veg",
      featured: true,
      
      description: "Editable placeholder for a vegetarian starter. Update name, description, price, and photo.",
      image: "images/food/placeholder-veg.svg",
      alt: "Placeholder image for a vegetarian starter"
    },
    {
      id: "nonveg-main-placeholder",
      name: "[Chef's Special Main Course]",
      category: "mains",
      diet: "non-veg",
      featured: false,
     
      description: "Editable placeholder for a signature non-vegetarian main dish. Replace with confirmed details.",
      image: "images/food/placeholder-nonveg.svg",
      alt: "Placeholder image for a non-vegetarian main course"
    },
    {
      id: "veg-main-placeholder",
      name: "[Vegetarian Main Dish]",
      category: "mains",
      diet: "veg",
      featured: false,
      
      description: "Editable placeholder for a seasonal vegetarian main course. Update once menu is finalized.",
      image: "images/food/placeholder-veg.svg",
      alt: "Placeholder image for a vegetarian main course"
    }
  ];

  function createMenuCard(item) {
    const card = document.createElement("article");
    card.className = "menu-card reveal is-visible";

    const media = document.createElement("div");
    media.className = "menu-card-media";
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.alt;
    img.loading = "lazy";
    img.width = 600;
    img.height = 450;
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "menu-card-body";

    const title = document.createElement("h3");
    title.className = "menu-card-title";
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.className = "menu-card-desc";
    desc.textContent = item.description;

    const footer = document.createElement("div");
    footer.className = "menu-card-footer";

    const price = document.createElement("span");
    price.className = "menu-card-price";
    price.textContent = item.price || "Price on request";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "menu-card-add";
    addBtn.setAttribute("aria-label", `Select ${item.name}`);
    addBtn.textContent = "+";

    footer.append(price, addBtn);
    body.append(title, desc, footer);
    card.append(media, body);
    return card;
  }

  function renderGrid(container, items) {
    if (!container) return;
    container.textContent = "";
    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No dishes match the selected filter yet.";
      container.appendChild(empty);
      return;
    }
    const frag = document.createDocumentFragment();
    items.forEach((item) => frag.appendChild(createMenuCard(item)));
    container.appendChild(frag);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const featuredGrid = document.getElementById("featuredMenuGrid");
    const menuGrid = document.getElementById("menuGrid");
    const filterButtons = document.querySelectorAll("[data-menu-filter]");
    const dietButtons = document.querySelectorAll("[data-diet-filter]");

    if (featuredGrid) {
      renderGrid(featuredGrid, MENU_ITEMS.filter((i) => i.featured).slice(0, 4));
    }

    if (!menuGrid) return;

    let activeCategory = "all";
    let activeDiet = "all";

    function update() {
      const filtered = MENU_ITEMS.filter((item) => {
        const matchCat = activeCategory === "all" || item.category === activeCategory;
        const matchDiet = activeDiet === "all" || item.diet === activeDiet;
        return matchCat && matchDiet;
      });
      renderGrid(menuGrid, filtered);
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-menu-filter") || "all";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        update();
      });
    });

    dietButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDiet = btn.getAttribute("data-diet-filter") || "all";
        dietButtons.forEach((b) => b.classList.toggle("active", b === btn));
        update();
      });
    });

    update();
  });
})();
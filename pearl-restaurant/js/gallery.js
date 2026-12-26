/**
 * Pearl Restaurant and Guest House - Gallery & Lightbox
 * -------------------------------------------------------------------------
 * Add new photos to RESTAURANT_GALLERY or ROOMS_GALLERY below.
 * Supports category filters, keyboard navigation, and accessible lightbox.
 */
(function () {
  "use strict";

  const RESTAURANT_GALLERY = [
    {
      src: "images/food/dining-spread.webp",
      alt: "Family dining table spread with fried momos, noodles, chilli dish, rice bowls, and pizza",
      caption: "Evening Dining Spread",
      category: "food"
    },
    {
      src: "images/food/breakfast-platter.webp",
      alt: "Freshly prepared breakfast platter with toast, omelette, pancakes, and tea",
      caption: "Morning Breakfast Platter",
      category: "food"
    },
    {
      src: "images/food/signature-mocktails.webp",
      alt: "Chilled blue and citrus-mint mocktails served at the bar",
      caption: "Signature Mocktails",
      category: "food"
    },
    {
      src: "images/restaurant/pearl-bar-lounge.webp",
      alt: "Pearl Restaurant illuminated bar counter and lounge interior",
      caption: "Restaurant Bar & Lounge Interior",
      category: "restaurant"
    }
  ];

  const ROOMS_GALLERY = [
    {
      src: "images/rooms/r3.png",
      alt: "Nighttime exterior view of Pearl Restaurant and Guest House building",
      caption: "Guest House Exterior (Evening)",
      category: "guesthouse"
    },
    {
      src: "images/rooms/rooom1.png",
      alt: "Placeholder for Standard Room photo",
      caption: "Standard Room — Add Real Photo",
      category: "rooms"
    },
    
  ];

  const allItems = [...RESTAURANT_GALLERY, ...ROOMS_GALLERY];
  let currentIndex = 0;
  let activeSet = allItems;

  function renderGallery(container, items) {
    if (!container) return;
    container.textContent = "";
    const frag = document.createDocumentFragment();

    items.forEach((item, idx) => {
      const fig = document.createElement("figure");
      fig.className = "gallery-card";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-trigger";
      btn.setAttribute("aria-label", `View image: ${item.caption}`);
      btn.addEventListener("click", () => openLightbox(items, idx));

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.loading = "lazy";
      img.width = 640;
      img.height = 480;

      const cap = document.createElement("figcaption");
      cap.className = "gallery-caption";
      cap.textContent = item.caption;

      btn.appendChild(img);
      fig.append(btn, cap);
      frag.appendChild(fig);
    });

    container.appendChild(frag);
  }

  let lightbox, lbImg, lbCaption, lbClose, lbPrev, lbNext;

  function openLightbox(items, index) {
    activeSet = items;
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function stepLightbox(delta) {
    if (!activeSet.length) return;
    currentIndex = (currentIndex + delta + activeSet.length) % activeSet.length;
    updateLightbox();
  }

  function updateLightbox() {
    const item = activeSet[currentIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = `${item.caption} (${currentIndex + 1} / ${activeSet.length})`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const restaurantGrid = document.getElementById("restaurantGalleryGrid");
    const roomsGrid = document.getElementById("roomsGalleryGrid");
    const filterButtons = document.querySelectorAll("[data-gallery-filter]");

    lightbox = document.getElementById("lightbox");
    lbImg = document.getElementById("lightboxImage");
    lbCaption = document.getElementById("lightboxCaption");
    lbClose = document.getElementById("lightboxClose");
    lbPrev = document.getElementById("lightboxPrev");
    lbNext = document.getElementById("lightboxNext");

    if (restaurantGrid) renderGallery(restaurantGrid, RESTAURANT_GALLERY);
    if (roomsGrid) renderGallery(roomsGrid, ROOMS_GALLERY);

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-gallery-filter") || "all";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

        const rSec = document.getElementById("restaurantGallerySection");
        const gSec = document.getElementById("roomsGallerySection");

        if (filter === "all") {
          rSec.hidden = false;
          gSec.hidden = false;
          renderGallery(restaurantGrid, RESTAURANT_GALLERY);
          renderGallery(roomsGrid, ROOMS_GALLERY);
        } else if (filter === "food" || filter === "restaurant") {
          rSec.hidden = false;
          gSec.hidden = true;
          renderGallery(restaurantGrid, RESTAURANT_GALLERY.filter((i) => i.category === filter));
        } else if (filter === "rooms" || filter === "guesthouse") {
          rSec.hidden = true;
          gSec.hidden = false;
          renderGallery(roomsGrid, ROOMS_GALLERY.filter((i) => i.category === filter));
        }
      });
    });

    if (lightbox) {
      lbClose.addEventListener("click", closeLightbox);
      lbPrev.addEventListener("click", () => stepLightbox(-1));
      lbNext.addEventListener("click", () => stepLightbox(1));
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      });
    }
  });
})();

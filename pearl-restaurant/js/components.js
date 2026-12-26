/**
 * Loads shared navbar and footer HTML components across all pages.
 * Uses relative paths so it works cleanly on cPanel shared hosting.
 */
(function () {
  "use strict";

  async function loadComponent(targetId, url) {
    const container = document.getElementById(targetId);
    if (!container) return null;

    try {
      const response = await fetch(url, { credentials: "same-origin" });
      if (!response.ok) throw new Error(`HTTP ${response.status} loading ${url}`);
      const html = await response.text();
      // Safe because navbar.html and footer.html are trusted same-origin static fragments
      container.innerHTML = html;
      return container;
    } catch (error) {
      console.error("Component load error:", error);
      return null;
    }
  }

  function applyConfigValues(root) {
    const cfg = window.PEARL_CONFIG || {};
    root.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (Object.prototype.hasOwnProperty.call(cfg, key)) {
        el.textContent = String(cfg[key]);
      }
    });

    const waHref = buildWhatsAppUrl(cfg.whatsappDefaultMessage);
    root.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      link.setAttribute("href", waHref);
      link.setAttribute("rel", "noopener noreferrer");
    });
  }

  function buildWhatsAppUrl(message) {
    const cfg = window.PEARL_CONFIG || {};
    const digits = String(cfg.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(message || cfg.whatsappDefaultMessage || "");
    if (!digits) return "contact.html";
    return `https://wa.me/${digits}?text=${text}`;
  }

  function setActiveNavLink() {
    const current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
      const page = link.getAttribute("data-page");
      const isActive = page === current;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("primaryNav");
    if (!toggle || !nav) return;

    const closeMenu = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  function initScrollHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  window.PearlUtils = Object.freeze({ buildWhatsAppUrl, applyConfigValues });

  document.addEventListener("DOMContentLoaded", async () => {
    const [navRoot, footerRoot] = await Promise.all([
      loadComponent("navbar-placeholder", "components/navbar.html"),
      loadComponent("footer-placeholder", "components/footer.html")
    ]);

    if (navRoot) {
      applyConfigValues(navRoot);
      setActiveNavLink();
      initMobileNav();
      initScrollHeader();
    }
    if (footerRoot) {
      applyConfigValues(footerRoot);
    }
  });
})();

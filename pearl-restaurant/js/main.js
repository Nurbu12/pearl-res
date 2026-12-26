/**
 * Pearl Restaurant and Guest House - Main Page Interactions
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    if (window.PearlUtils) {
      window.PearlUtils.applyConfigValues(document);
    }

    // Subtle reveal animation for sections with .reveal
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length > 0) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  });
})();

/**
 * Pearl Restaurant and Guest House - Contact & WhatsApp Enquiry Handler
 * -------------------------------------------------------------------------
 * No fake form submissions and no browser storage of user messages.
 * If contactFormEndpoint is set in config.js, submits via HTTPS POST.
 * Otherwise, validates inputs and opens a pre-filled WhatsApp enquiry.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const cfg = window.PEARL_CONFIG || {};
    const mapFrame = document.getElementById("googleMapFrame");
    const mapPlaceholder = document.getElementById("mapPlaceholder");

    if (mapFrame && cfg.mapsEmbedUrl && cfg.mapsEmbedUrl.startsWith("https://")) {
      mapFrame.src = cfg.mapsEmbedUrl;
      mapFrame.hidden = false;
      if (mapPlaceholder) mapPlaceholder.hidden = true;
    }

    const form = document.getElementById("enquiryForm");
    const statusBox = document.getElementById("formStatus");
    if (!form || !statusBox) return;

    function setStatus(message, type) {
      statusBox.textContent = message;
      statusBox.className = `form-status ${type}`;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = (form.elements.name?.value || "").trim();
      const phone = (form.elements.phone?.value || "").trim();
      const enquiryType = (form.elements.enquiryType?.value || "General Enquiry").trim();
      const message = (form.elements.message?.value || "").trim();

      if (!name || !message) {
        setStatus("Please enter your name and enquiry message.", "is-error");
        return;
      }

      if (cfg.contactFormEndpoint && cfg.contactFormEndpoint.startsWith("https://")) {
        setStatus("Sending enquiry...", "is-info");
        try {
          const response = await fetch(cfg.contactFormEndpoint, {
            method: "POST",
            headers: { "Accept": "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone, enquiryType, message })
          });
          if (!response.ok) throw new Error("Form submission failed");
          form.reset();
          setStatus("Thank you! Your enquiry has been sent.", "is-success");
        } catch (err) {
          setStatus("Could not send via the form service. Please use the WhatsApp button below.", "is-error");
        }
        return;
      }

      // No backend configured: build a safe, pre-filled WhatsApp enquiry
      const waText =
        `Hello Pearl Restaurant and Guest House,
` +
        `Name: ${name}
` +
        (phone ? `Phone: ${phone}
` : "") +
        `Type: ${enquiryType}
` +
        `Message: ${message}`;

      const waUrl = window.PearlUtils
        ? window.PearlUtils.buildWhatsAppUrl(waText)
        : "https://wa.me/";

      setStatus(
        "No backend form service is connected yet. Opening WhatsApp with your pre-filled enquiry.",
        "is-info"
      );
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });
})();

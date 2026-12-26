/**
 * Pearl Restaurant and Guest House - Central Site Configuration
 * -------------------------------------------------------------------------
 * Edit your business contact details, WhatsApp number, social links,
 * and form endpoint in this single file. Do NOT store passwords, API keys,
 * or private credentials in frontend JavaScript.
 */
window.PEARL_CONFIG = Object.freeze({
  brandName: "Pearl Restaurant and Guest House",
  shortName: "Pearl",
  tagline: "Quality Dining & Comfortable Stays",

  // Replace with your live WhatsApp number in international format (digits only, no + or spaces)
  whatsappNumber: "9779800000000",
  whatsappDefaultMessage: "Hello Pearl Restaurant and Guest House, I would like to make an enquiry about dining or room availability.",

  // Editable business placeholders
  phoneDisplay: "+977-98XXXXXXXX",
  email: "info@pearlrestaurantandguesthouse.com",
  address: "[Street Address, City, Province, Nepal]",
  openingHours: "Daily: [Opening Time] – [Closing Time]",
  checkInOut: "Check-in: [Time] | Check-out: [Time]",

  // Optional: Google Maps embed URL (replace with your official embed URL from Google Maps)
  mapsEmbedUrl: "",

  // Optional: Third-party form endpoint (e.g., Formspree URL) for contact.html
  // Leave empty until configured. No fake submissions are sent when empty.
  contactFormEndpoint: "",

  // Social links (replace '#' with your live profile URLs)
  social: {
    facebook: "#",
    instagram: "#",
    tiktok: "#"
  },

  year: new Date().getFullYear()
});

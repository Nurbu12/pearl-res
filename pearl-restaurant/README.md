# Pearl Restaurant and Guest House — Website

A clean, responsive, pearl-inspired static website built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** for direct deployment on **cPanel shared hosting**.

## Folder Structure
- `index.html`, `about.html`, `menu.html`, `gallery.html`, `contact.html` — Five main pages.
- `components/` — Reusable `navbar.html` and `footer.html` loaded via `js/components.js`.
- `css/` — `style.css` (theme tokens & layout), `components.css` (navbar/footer/cards/lightbox/forms), `responsive.css` (mobile/tablet breakpoints).
- `js/` — `config.js` (central settings & WhatsApp number), `components.js`, `main.js`, `menu.js`, `gallery.js`, `contact.js`.
- `images/` — Organized into `logo/`, `hero/`, `food/`, `restaurant/`, `rooms/`, and `gallery/`.
- `.htaccess`, `robots.txt`, `sitemap.xml` — Security headers, SEO, and cPanel hardening.

## Quick Customization
1. **Contact details & WhatsApp:** Edit `js/config.js` (`whatsappNumber`, `phoneDisplay`, `email`, `address`, `openingHours`, `mapsEmbedUrl`).
2. **Menu items & prices:** Edit the `MENU_ITEMS` array in `js/menu.js`.
3. **Photos:** Replace placeholder SVGs in `images/rooms/` and add new photos to `js/gallery.js`.
4. **Contact form backend (optional):** Add a Formspree/third-party HTTPS endpoint to `contactFormEndpoint` in `js/config.js`. When empty, submissions open a pre-filled WhatsApp enquiry instead of faking submission.

## Local Preview
Because the shared navbar/footer load via `fetch()`, run a local server (do not double-click `index.html`):
- In VS Code, use the **Live Server** extension, or run `python -m http.server 8000` inside `pearl-restaurant/`.

## cPanel Deployment Steps
1. Upload all contents of `pearl-restaurant/` into `public_html` via cPanel File Manager.
2. Enable **SSL/TLS (AutoSSL)** in cPanel for your domain.
3. Uncomment the HTTPS redirect block in `.htaccess` after SSL is active.
4. Update `https://yourdomain.com/` in `robots.txt`, `sitemap.xml`, and page `<link rel="canonical">` tags.

## Security Checklist
- [x] HTTPS/SSL enabled and redirect active in `.htaccess`
- [x] Directory listing disabled (`Options -Indexes`)
- [x] Security headers set (`CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`)
- [x] No `eval()`, no passwords/API keys in frontend JS, no browser storage of form data
- [x] External links use `rel="noopener noreferrer"`

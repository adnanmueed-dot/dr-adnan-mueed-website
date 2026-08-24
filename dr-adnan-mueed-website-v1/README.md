# Dr. Adnan Mueed — Version 1 Website

A lightweight bilingual (English/Bangla), mobile-first static website for Dr. Adnan Mueed.

## Files

- `index.html` — main single-page website
- `css/style.css` — design system and responsive layout
- `js/script.js` — language switcher, mobile menu, appointment-to-WhatsApp workflow
- `images/doctor-hero.jpg` — website crop of supplied photograph
- `images/doctor-about.jpg` — smaller about-page image
- `privacy.html` — starter privacy page
- `disclaimer.html` — medical disclaimer
- `favicon.svg` — simple AM favicon
- `robots.txt`, `sitemap.xml` — SEO basics

## Version 1 booking workflow

The appointment form opens WhatsApp with a prefilled request. It is NOT a payment system and does NOT confirm an appointment automatically. The practice should reply and confirm the time.

## Publish with GitHub + Cloudflare Pages

1. Create a GitHub repository, e.g. `dr-adnan-mueed-website`.
2. Upload the contents of this folder to the repository.
3. Create a Cloudflare account.
4. Go to Workers & Pages → Create application → Pages → Connect to Git.
5. Select the GitHub repository.
6. Production branch: `main`.
7. Build command: `exit 0`.
8. Build output directory: `/` (root).
9. Deploy.
10. Test the resulting `*.pages.dev` URL on Android and desktop.
11. After the site is approved, connect your custom domain.

## Before public launch

- Replace/confirm the final professional photograph.
- Confirm the exact wording of every qualification and professional title.
- Confirm chamber names, addresses and hours.
- Add a real Google Maps destination after checking the exact locations.
- Add social links when available.
- Replace `https://dradnanmueed.com` in SEO metadata/sitemap with the actual domain if different.
- Review the privacy/disclaimer pages for your actual workflow and applicable Bangladeshi requirements.
- Do not collect patient medical records or payment credentials in this static website.

## Future Version 2

Add:
- proper appointment database
- payment gateway (e.g. an appropriate Bangladesh merchant gateway)
- server-side payment verification
- automated appointment confirmation
- email/SMS/WhatsApp reminders
- Google Meet workflow
- secure patient portal only after a proper privacy/security design

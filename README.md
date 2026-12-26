# Placid Systems — static website

A bilingual (German/English) static website for DigitalOcean App Platform Static Sites or any ordinary web server.

## Included

* `index.html` — the website, with Human / Technology perspectives and four offers
* `styles.css` — responsive layout and Human/Technology visual themes
* `script.js` — language, visual-theme, perspective and mobile navigation controls
* `assets/placidp.svg` and `assets/favicon.svg` — brand assets
* `impressum.html`, `datenschutz.html` — legal-page working templates; **not ready for publication**

## Human / Technology

Human is the default and preserves the human-facing copy. Technology provides a paired technical explanation of the same topics in German and English, with a restrained deep green/charcoal palette. The perspective switch does not change the service, offer names, prices, or contact destination.

The Placid ON/OFF visual switch is separate: OFF uses grayscale brutalist architecture imagery instead of the nature imagery. The selected perspective and visual theme are stored in browser `localStorage` as `placid-perspective` and `placid-mode`; language is stored as `placid-language`.

## Offers

The offers section lists Infrastructure Reality Check (€199 once), Placid Monitor Essentials (from €79/month*), Placid Monitor (from €199/month), and Managed Infrastructure (from €499/month). Draft scope copy is present for review. Confirm the final inclusions, especially for monthly starting prices, before publication.

## Run locally

Open `index.html`, or run `python -m http.server 8000` and visit http://localhost:8000.

## Deploy to DigitalOcean App Platform

1. Commit and push the contents of this folder to your Git repository.
2. In DigitalOcean, create an App and connect the repository.
3. Select **Static Site**.
4. Set the source directory to `/` (or the subdirectory containing these files).
5. No build command is required. Use `/` as the output directory if the form requests one.
6. Deploy, then attach your custom domain when ready.

## External assets and publication checklist

Brutalist/nature photos are loaded from Unsplash and fonts from Google Fonts; the requests require an internet connection and contact third parties. Review licensing and privacy implications before publication.

* Confirm the offer scope and terms, especially what monthly starting prices include.
* Replace `hello@placidsystems.de` if this is not the final mailbox.
* Verify company name, legal form, business address and contact details.
* Complete the legal templates with accurate details and obtain appropriate review.
* Review all copy, links, domain, and social profiles.

This package deliberately does not invent personal, business-registration or legal information.


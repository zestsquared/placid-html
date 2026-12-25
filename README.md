# Placid Systems — static website

A super bilingual (German/English) static website for DigitalOcean App Platform Static Sites or any ordinary web server.

## Included

* `index.html` — main website
* `styles.css` — responsive layout and Placid ON/OFF visual themes
* `script.js` — language/theme controls and mobile navigation
* `impressum.html`, `datenschutz.html` — legal-page working templates; **not ready for publication**
* `assets/favicon.svg` — favicon

## Run locally

Open `index.html` in a browser, or use a local static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy to DigitalOcean App Platform

1. Commit and push the contents of this folder to your Git repository.
2. In DigitalOcean, create an App and connect the repository.
3. Select **Static Site**.
4. Set the source directory to `/` (or the subdirectory containing these files).
5. No build command is required. Use `/` as the output directory if the form requests one.
6. Deploy, then attach your custom domain when ready.

## Placid ON / OFF

The toggle changes the visual presentation without changing the content:

* **ON** uses atmospheric nature imagery and a deep green palette.
* **OFF** uses a clean, restrained technical palette with no remote background photography.

The preference and language are saved in browser `localStorage`. The site remains usable if storage is unavailable.

## Temporary external assets

The current visual theme uses placeholder images hosted by Unsplash (`images.unsplash.com`) and Google Fonts. They require an internet connection and cause requests to third-party servers. Replace them with your own licensed images and preferably self-host the fonts before production if you want to minimise third-party requests.

To replace the images, edit the three CSS variables at the top of `styles.css`:

* `--hero-image`
* `--break-image`
* `--about-image`

The OFF theme intentionally hides the photos.

## Before going public — important checklist

* Replace `hello@placidsystems.de` if this is not your final mailbox.
* Verify company name, legal form, business address and contact details.
* Complete `impressum.html` and `datenschutz.html` with accurate details; obtain appropriate legal review.
* Review external Google Fonts and Unsplash requests and the privacy notice.
* Check all copy, contact details, domain and social links.
* Add a real contact method and, if desired, LinkedIn/company profile links.

This package deliberately does not invent personal, business-registration or legal information.


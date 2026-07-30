# Beyond Beauty Skin, Laser & Aesthetic Clinic — Vehari

Static website for Beyond Beauty Skin, Laser and Aesthetic Clinic, Near Gymkhana, Vehari, Punjab, Pakistan.
Dr. Bareera Usman, MBBS — PMDC 74309-P.

## Live site
https://REPLACE-WITH-YOUR-URL

## Stack
Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no framework.
Every page is a static `index.html` inside its own folder, so URLs stay clean (`/treatments/hydrafacial/`).

## Structure
```
index.html            Home
404.html              Not-found page
robots.txt            Search-engine rules
sitemap.xml           24 URLs
css/style.css         All styling (single file, cached across pages)
js/main.js            Quiz, sliders, counters, filters, nav
about/                meet-dr-bareera/   contact/
treatments/           Hub + 9 treatment pages
technology/           gallery/           testimonials/
blog/                 Index + 3 articles
faqs/                 privacy-policy/    terms/
images/brand/         Logo, favicons, Open Graph image
images/doctor/        Dr. Bareera photographs
images/clinic/        Clinic interior photographs
images/technology/    Equipment photographs
images/treatments/    Treatment photographs
```

## Before going live
Search and replace these placeholders across all files:

| Placeholder | Replace with |
|---|---|
| `DOMAIN` | Your live domain, no protocol and no trailing slash |
| `EMAIL` | Clinic email address |
| `GOOGLE_MAPS_URL` | Google Maps link to the clinic |
| `GOOGLE_BUSINESS_PROFILE_URL` | Google Business Profile link |
| `INSTAGRAM_URL` / `FACEBOOK_URL` | Social page links |
| `LAT` / `LNG` | Clinic coordinates from Google Maps |
| `POSTAL_CODE` | Vehari postal code |
| `PRICE` / `OFFER_END_DATE` | Package prices and validity |

## Notes
- `.nojekyll` is required so GitHub Pages serves the folders as-is.
- The contact form needs a form endpoint (Web3Forms or Formspree) — static hosting cannot process forms.
- All internal links are relative, so the site works in a subfolder as well as at a domain root.

## Licence
Content, photographs and logo © Beyond Beauty Skin, Laser and Aesthetic Clinic. All rights reserved.

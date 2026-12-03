# SS Healing Rays — React + Vite

React + Vite version of the `customer-view` PHP website. The design is unchanged:
the same CSS files, the same Bootstrap 5.3.3 / Bootstrap Icons 1.11.3 / Swiper 11
libraries, and the same HTML structure (every section was converted from the
PHP-rendered page and checked against it).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Deploy (Apache / cPanel)

Upload **the contents of `dist/`** to the web root. `public/.htaccess` is copied into
`dist/`. It sends every page URL to `index.html`, so React Router handles routing.
It also 301-redirects old `*.php` links to their clean URLs.

On Netlify or Vercel, add an equivalent "rewrite all to /index.html" rule instead.

## Project structure

```
index.html                 page shell (fonts, favicon) – was the <head> in common/header.php
public/
  assets/                  all images/logos (copied from the PHP project's assets/)
  .htaccess, robots.txt, sitemap.xml
src/
  main.jsx                 loads Bootstrap, Swiper, Bootstrap Icons + all site CSS (same order as header.php)
  App.jsx                  routes (+ the URL aliases from .htaccess/router.php)
  config/site.js           nav menu, phone numbers, per-page title/description/header button
  components/
    Layout.jsx             header + page + footer + global modals, page title/meta, body class
    Header.jsx             common/header.php
    Footer.jsx             common/footer.php
    Button.jsx             common/button.php
    ExploreServices.jsx    common/explore-services.php
    Preloader.jsx          common/preloader.php
    modals/                popupbookingform.php, productenquiryform.php, serviceform.php
  pages/                   one file per PHP page (index.php → HomePage.jsx, …)
  sections/                one file per PHP section (home/banner.php → sections/home/HomeBanner.jsx, …)
  lib/pageBehaviors.js     sliders, counters, accordions, filters, modal helpers
                           (assets/js/*.js + the inline <script> blocks)
  lib/forms.js             submit handler shared by all forms
  styles/                  assets/css/*.css + extracted-inline.css (the inline <style> blocks)
```

## URLs

| URL | Page |
|-----|------|
| `/` | Home |
| `/aboutus`, `/about`, `/about-us` | About |
| `/services`, `/service` | Healing services |
| `/training`, `/trainings` | Training |
| `/course`, `/courses` | Holistic Transformation Program |
| `/workshop`, `/workshops` | Workshops |
| `/ame-crystals` | Âme Crystals (`/gallery` redirects here) |
| `/shamaa`, `/shamaa-wellness`, `/wellness` | SHAMAA |
| `/customersstories`, `/customer-stories`, `/customerstories` | Client stories |
| `/contact` | Contact |
| `/sravanti`, `/sreeparvathy` | Healer profiles |

Unknown URLs show the homepage, as `router.php` did.

## Things to know

* **Forms**: the customer enquiry form (Contact page, home page, service cards, profile
  pages) is connected to the Laravel API – see *Enquiry form* below. The Âme Crystals /
  SHAMAA product enquiry modal still only clears itself (`src/lib/forms.js`): products are
  not part of the API catalogue yet.
* **Editing content**: text and images are in the files under `src/sections/…`.
  Header menu items, phone numbers and page titles are in `src/config/site.js`.
* The SHAMAA page included the booking popup twice in PHP (duplicate IDs). The React
  version renders it once.

## Enquiry form (Laravel API)

### API base URL

| Command | Source | Value |
|---------|--------|-------|
| `npm run dev` | `.env.development` | `/api/v1`, proxied by Vite to `VITE_API_PROXY_TARGET` (`http://127.0.0.1:8000`) |
| `npm run build` | `.env.production.local` or the CI/hosting environment | e.g. `https://api.sshealingrays.com/api/v1` |

Copy `.env.example` to `.env.production.local` and set `VITE_API_BASE_URL` before building.
The development URL is never compiled into a production build; if the variable is missing the
build prints a warning and the form shows "temporarily unavailable". The production website
origin must be listed in the Laravel `CORS_WEBSITE_ORIGINS`.

Optional variables: `VITE_FOUNDER_ID_SREEPARVATHY`, `VITE_FOUNDER_ID_SRAVANTI` (otherwise
looked up from `GET /public/founders` by name), `VITE_ENQUIRY_HONEYPOT_FIELD` (must match
`SSR_PUBLIC_ENQUIRY_HONEYPOT`), `VITE_PRIVACY_POLICY_URL` (link under the consent checkbox).

### Using the form

```jsx
<EnquiryForm displayMode="page" />                         // full page (Contact)
<EnquiryForm displayMode="section" />                      // embedded section (home)
<EnquiryForm defaultServiceSlug="reiki-healing" lockService />
<EnquiryForm founder="sravanti" />                         // only that practitioner's services
```

| Prop | Purpose |
|------|---------|
| `displayMode` | `page`, `section` (default) or `modal` |
| `heading`, `description`, `eyebrow`, `headingLevel`, `headingId` | Header content / semantics |
| `defaultCategoryId` | Preselect a category |
| `defaultServiceId` / `defaultServiceSlug` | Preselect a service (slug uses `GET /public/services/{slug}`) |
| `lockService` | Keep the preselected category and service fixed |
| `preferredFounderId` / `founder` | Limit to a practitioner's services (`?founder_id=`) and preselect them |
| `originPage` | Override `origin_page` (default: current path, without query string) |

**Modal** – one global `#enquiryModal` lives in `Layout`. Open it from any button or link:

```html
<a href="#enquiryModal" data-bs-toggle="modal" data-bs-target="#enquiryModal"
   data-service-slug="therapeutic-yoga">Enquire Now</a>
<button data-bs-toggle="modal" data-bs-target="#enquiryModal" data-founder="sravanti">Connect With Me</button>
```

Also supported: `data-category-id`, `data-service-id`, `data-founder-id`, `data-lock-service="true"`,
`openEnquiryModal({...})` from `src/lib/enquiryModal.js`, and links such as
`/services?enquire=therapeutic-yoga` (campaign landing links; `?service=`, `?training=`,
`?course=`, `?workshop=` work too when the value is a service slug).

Service slugs come from the Laravel `ServiceCatalogueSeeder`. If a slug is renamed there,
update the matching `data-service-slug` in `src/sections/*/…Cards.jsx`; an unknown slug opens
the normal form with a short notice.

**Campaigns** – `utm_source`, `utm_medium` and `utm_campaign` are read from the URL and kept
in memory while the visitor browses (no cookies or storage), then sent with the enquiry.

Files: `src/components/enquiry/*`, `src/lib/api/*`, `src/lib/attribution.js`,
`src/lib/enquiryModal.js`, `src/config/api.js`, `src/config/enquiry.js`, `src/styles/enquiry.css`.

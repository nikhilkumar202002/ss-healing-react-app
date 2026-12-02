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

* **Forms**: the PHP forms posted back to the page, but nothing on the server
  processed them, so nothing was ever sent. The React forms keep the same behaviour
  (no reload, the form clears). Connect them to email, WhatsApp or an API in
  `src/lib/forms.js`.
* **Editing content**: text and images are in the files under `src/sections/…`.
  Header menu items, phone numbers and page titles are in `src/config/site.js`.
* The SHAMAA page included the booking popup twice in PHP (duplicate IDs). The React
  version renders it once.

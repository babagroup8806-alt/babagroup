# BABA CONSTRUCTION — Website

Production-ready website for a residential and commercial contractor.
Built with **React 19, Vite, JavaScript, React Router, Tailwind CSS v4,
Motion and react-icons**. Static build, deployed on Vercel and compatible
with Netlify or Cloudflare Pages.

## Business details (from the brief)

| Field | Value |
|---|---|
| Firm name | BABA CONSTRUCTION |
| Legal name | Nasiroddin Dadamiya Sayyed |
| GSTIN | 27FTMPS8867K1ZD |
| Description | Residential and commercial contractor |
| Service areas | Pithan, Sambhaji Nagar, Jalna, Shevgao, Ambad, Pachod, Shagad Ahmednagar |
| Services | New construction, renovation, interiors, turnkey projects |
| Target clients | Homeowners, developers, businesses |
| WhatsApp | 918806206695 (click-to-chat: `https://wa.me/918806206695`) |
| Phone | 8806206695 |
| Email | babagroup8806@gmail.com |
| Office | Balaji Complex, Above VM gym, Paithan MIDC, Chh. Sambhajinagar - 431148 |
| Domain | `[PLACEHOLDER]` babagroup.com or default subdomain (not confirmed) |

## Pages

1. Home — hero, WhatsApp CTA, services overview, featured projects (placeholder), why choose us, work process, testimonials (hidden until real), FAQ
2. About — story, approach, safety & quality, registrations (placeholders), team (placeholder)
3. Services — listing + per-service detail (scope & typical process)
4. Projects — gallery filterable by type/status + detail page per project (placeholder until real photos added)
5. Contact — form (Formspree), map placeholder, click-to-call & WhatsApp
6. Privacy policy & 404

Plus a floating WhatsApp button (bottom-right, `#25D366`) on every page and
WhatsApp buttons in the navbar, hero, contact page, footer and project pages.

## Tech & quality

- React 19 + Vite + React Router (lazy-loaded routes)
- Tailwind CSS v4 — mobile-first, light & dark mode (system preference +
  manual toggle, persisted in localStorage)
- Motion for subtle animation (respects `prefers-reduced-motion`)
- react-icons
- WCAG AA-aware: focus-visible outlines, accessible labels, keyboard
  navigable, semantic HTML, `lang="en"`
- SEO: unique title/meta + Open Graph per page, `sitemap.xml`, `robots.txt`,
  `LocalBusiness` JSON-LD, theme-color meta
- Images: lazy-loaded, hero loaded eagerly; missing photos are clearly
  labelled placeholders (never presented as our own work)
- No testimonials, projects or statistics are invented. Missing data is
  marked `[PLACEHOLDER]` (see list below).
- Target: Lighthouse 90+ on mobile

## Getting started

```bash
# install dependencies
npm install

# copy .env.example to .env.local and add your Formspree endpoint
# edit .env.local and set VITE_FORMSPREE_ENDPOINT

# start dev server
npm run dev

# production build
npm run build

# preview production build locally
npm run preview

# lint
npm run lint
```

## Environment variables

`VITE_` variables are visible in the browser — **do not put secrets in them**.
The Formspree form ID is an endpoint identifier, not an email-service secret.

To receive contact form enquiries by email:

1. Create a Formspree account and a form at https://formspree.io/.
2. Set the form's email notification recipient to `babagroup8806@gmail.com`
   and complete any email verification Formspree requests.
3. This project's Formspree endpoint is
   `https://formspree.io/f/mbgyqolw`. It is set in the local `.env.local` file.
4. In Vercel, open **Project Settings → Environment Variables** and add
   `VITE_FORMSPREE_ENDPOINT` with the value
   `https://formspree.io/f/mbgyqolw`. Select **Production** (and **Preview**
   if you want forms enabled on preview deployments), save, then redeploy.
   Vite embeds this value at build time, so changing it does not update an
   existing deployment.
5. Submit a test enquiry and check the recipient inbox and spam folder.

The contact form is configured to submit to Formspree. Email delivery still
depends on the Formspree notification recipient being verified and the
endpoint being configured in Vercel.

## How to edit content

Keep content in `src/data/` so no code changes are needed for most edits:

- `src/data/business.js` — firm details, phone, email, address, WhatsApp number,
  service areas, homepage stats, registrations (placeholders), domain
- `src/data/services.js` — services, scope, typical process
- `src/data/projects.js` — project gallery, including the premium row-house
  launch and the residential construction/handover photo collection
- `src/data/portfolioPhotos.js` — captions and alt text for the supplied
  portfolio photos in `src/assets/portfolio/`
- `src/data/faqs.js` — frequently asked questions

Add real project photos to `src/assets/projects/` and reference them in
`src/data/projects.js`. They will appear in the gallery and detail pages
automatically. Testimonials are hidden until real ones are provided — do not
invent them.

Brand colours are a **proposed palette** in `src/index.css` (`@theme`). Replace
the hex values to match your actual brand.

## Deployment (static hosting)

I cannot deploy this for you (no Netlify/Cloudflare access or credentials
were provided), and I will not report a URL I have not verified. Deploy
yourself in one of these ways — both auto-deploy from `main`, give HTTPS and
handle direct links:

### Option A — Netlify (recommended)
1. Push this repo to GitHub.
2. Log in to Netlify → "Add new site" → "Import an existing project" → select
   your GitHub repo.
3. Build command: `npm run build`  ·  Publish directory: `dist`
4. Add environment variable `VITE_FORMSPREE_ENDPOINT` (from `.env`).
5. Deploy. Netlify gives a `*.netlify.app` URL; add your custom domain
   (e.g. `babagroup.com`) in Domain settings and enable HTTPS.

### Option B — Cloudflare Pages
1. Push to GitHub.
2. Cloudflare Dashboard → Pages → "Create a project" → connect GitHub repo.
3. Framework preset: Vite  ·  Build command: `npm run build`
   ·  Build output directory: `dist`
4. The repository includes `.env.production` with
   `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/mbgyqolw`. Vite uses this
   file automatically for production builds. If you override the value in
   Cloudflare Pages under **Settings → Environment variables**, add
   `VITE_FORMSPREE_ENDPOINT` for both Production and Preview environments.
   Redeploy after changing it because Vite embeds it at build time.
5. Deploy; add custom domain in Pages → Domains.

Both provide preview URLs for branches and HTTPS. After deploying, open the
live URL and run the test checklist below.

### About pre-rendering / search-engine previews

This build is a client-side SPA. Per-page titles, descriptions and Open Graph
tags are set by the `Head` component once the page loads (search engines that
execute JavaScript will see them). The homepage also has static Open Graph tags
in `index.html` for link previews.

If you need **every URL** to return static HTML with correct Open Graph tags
(for WhatsApp link previews and simple crawlers), add a build-time prerender:

1. Add `src/entry-server.jsx` using `react-dom/server` `renderToString` and
   `react-router-dom/server` `StaticRouter` for each route.
2. Add `build.ssr` to `vite.config.js` and run `vite build --ssr` to create a
   server bundle.
3. Add a prerender script that renders each route to HTML and writes
   `dist/<route>/index.html`, then copies client assets into place.
4. Re-deploy; `dist/` will contain one HTML file per route.

## Placeholder list (replace before launch)

- Registrations / licences — `gst` is supplied; `yearsInBusiness`,
  `registrations` and `rera` in `src/data/business.js` still need confirmation
- Logo — supplied Baba Group logo is used in the navbar and footer
- Project photos — supplied construction, completed-home and handover photos
  are in `src/assets/portfolio/`; add photo metadata in
  `src/data/portfolioPhotos.js`
- Testimonials — hidden until real customer feedback is provided
- Domain — `business.domain` in `src/data/business.js` (not confirmed;
  `babagroup.com` or default subdomain)
- Brand colours / fonts — proposed in `src/index.css` (`@theme`); not supplied
- Formspree endpoint — `VITE_FORMSPREE_ENDPOINT` in `.env` (required for the
  contact form to send)
- `og-image.svg` — replace with a real project/brand image

## Test checklist

- [ ] Homepage loads; title and description correct
- [ ] WhatsApp button (navbar, hero, footer, floating) opens
  `https://wa.me/918806206695?text=...` in a new tab on **mobile** and
  **desktop**; default message mentions the firm name
- [ ] Contact form validates (empty fields, bad phone), shows success and
  error states; honeypot present
- [ ] Click-to-call (`tel:8806206695`) and mailto links work on mobile
- [ ] All navigation links work, including direct links to `/services`,
  `/projects`, `/contact`, `/privacy` and a 404 route
- [ ] Light and dark mode both render correctly; toggle persists
- [ ] `sitemap.xml`, `robots.txt` and `/og-image.svg` are accessible
- [ ] Mobile layout is usable (navbar hamburger menu, form, buttons)
- [ ] `npm run build` and `npm run lint` both pass

## Notes

- No database. The contact form sends via Formspree.
- `whatsapp_click` events are tracked (logged in dev; wire up your analytics
  provider in `src/lib/analytics.js`).
- Nothing was invented: no fake testimonials, projects, statistics,
  certifications or awards. All missing info is clearly marked `[PLACEHOLDER]`.

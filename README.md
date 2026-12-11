# Komorebi Papercraft — website

German-first (with English) website for **Komorebi Papercraft**, a small handmade bookbinding studio in Berlin ([@komorebi.papercraft](https://www.instagram.com/komorebi.papercraft/)).

> **Status: preview / demo mode.** All products are labelled samples, checkout is deliberately disabled (no payment is ever simulated), legal pages are drafts, and search engines are blocked. Preview: hosted on Vercel (project `komorebi-papercraft`, deploys from `main`). See [PROJECT_STATUS.md](PROJECT_STATUS.md) and [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md).

## Quick start

Requirements: Node.js 20.9 or newer (tested with Node 22).

```bash
npm install
cp .env.example .env.local     # optional – everything works without it (demo mode)
npm run dev                    # http://localhost:3000  → redirects to /de (or /en for English browsers)
```

Production build:

```bash
npm run build && npm start
```

Quality checks:

```bash
npm run typecheck              # TypeScript
npm run validate:content       # checks every product file in content/products
node scripts/qa.mjs            # with the site running: link crawl, console errors, axe a11y, key flows, screenshots → qa-report/
```

## What's inside

| Area | Where |
|---|---|
| Business details (legal name, address, VAT mode) | `src/config/site.ts` |
| Products (one JSON file each) | `content/products/*.json` – template: `content/products/_template.json` |
| Market & exhibition dates | `content/events.ts` |
| Journal articles (Markdown, one file per language) | `content/journal/<slug>.<de|en>.md` |
| Legal & service pages (Markdown drafts) | `content/legal/*.md` |
| All page copy (German / English) | `src/i18n/de.ts`, `src/i18n/en.ts` |
| Brand tokens (colours, type) | `src/app/globals.css` (`@theme`) |
| Photos | `public/images/…` |

Pages: Home, Shop (filters, search, sort, availability), 5 collections, product detail, custom-order enquiry, About me, The craft, Materials, Journal, Markets, Contact, FAQ, Shipping, Returns, Impressum, Datenschutz, Widerrufsbelehrung, AGB, Accessibility, electronic withdrawal function ("Vertrag widerrufen"), basket, order summary, QR landing page (`/de/hallo`) and printable QR card (`/de/hallo/print`).

## Documentation

- [Project status](PROJECT_STATUS.md) — implemented vs. proposed vs. pending owner decisions
- [Brand guidelines](docs/BRAND_GUIDELINES.md)
- [Website architecture](docs/ARCHITECTURE.md)
- [Product catalogue template](docs/PRODUCT_CATALOGUE_TEMPLATE.md)
- [Content & copywriting](docs/CONTENT_AND_COPY.md)
- [SEO implementation report](docs/SEO_REPORT.md) and [keyword strategy](docs/KEYWORD_STRATEGY.md)
- [Photography guide](docs/PHOTOGRAPHY_GUIDE.md)
- [Exhibition & QR guide](docs/EXHIBITION_QR_GUIDE.md)
- [Analytics implementation guide](docs/ANALYTICS_GUIDE.md)
- [Legal readiness checklist](docs/LEGAL_READINESS_CHECKLIST.md) ⚠ needs professional review
- [Deployment guide](docs/DEPLOYMENT.md)
- [Launch checklist](docs/LAUNCH_CHECKLIST.md)
- [Portfolio case study](docs/CASE_STUDY.md)

## Safety rails built in

- `NEXT_PUBLIC_ALLOW_INDEXING` defaults to `false` → `robots.txt` disallows everything and every page is `noindex`.
- `NEXT_PUBLIC_COMMERCE_MODE=demo` → checkout button disabled, clear notice, "send as enquiry" instead.
- Without `RESEND_API_KEY`, forms validate and show a preview of the e-mail, but **nothing is sent or stored**.
- Google Analytics loads **only** if `NEXT_PUBLIC_GA4_ID` is set **and** the visitor opts in.
- No secrets in the repository; see `.env.example`.

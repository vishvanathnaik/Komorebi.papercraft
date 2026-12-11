# Website architecture

## 1. E-commerce decision

The studio sells mainly at markets today, makes small batches and one-off pieces, and has a founder whose time belongs at the workbench, not in server admin. Three options were compared:

| Criterion | Shopify (hosted checkout) | WooCommerce (WordPress) | Custom catalogue + enquiry |
|---|---|---|---|
| Upfront effort | Low | Medium–high (hosting, plugins, theme) | Already built here |
| Running cost | Monthly plan + payment fees (check current [Shopify pricing](https://www.shopify.com/pricing)) | Hosting + paid plugins + maintenance time | Hosting only (free tiers possible) |
| Maintenance & security | Shopify handles PCI, updates, checkout | Owner must update WordPress/plugins regularly | Minimal (static site) |
| Inventory & orders | Built-in, mobile app, POS for markets | Built-in, plugin-dependent | Manual (e-mail) |
| Legal checkout features (button text, VAT, invoices) | Mature, maintained | Plugin-dependent (e.g. German Market) | Not applicable – no checkout |
| Founder skill needed | Low | Medium | Low (edit JSON files) or via Shopify |
| Market-stall sales (card payments, stock sync) | Shopify POS app | Extra plugins | — |

**Decision: two-phase approach.**

- **Phase 1 (now, built):** custom catalogue with a demo-mode basket and **enquiry-based ordering**. No payment is processed or simulated. Custom work — which the founder explicitly welcomes ("Deine Idee, mein Erschaffen") — always goes through enquiry. Cost: hosting only.
- **Phase 2 (when the founder wants online sales):** **Shopify** as the commerce back-end with **hosted checkout**. The website keeps its own design; the basket hands over to Shopify via the Storefront API (`cartCreate` → `checkoutUrl`). Shopify then handles payment, tax, shipping rates, order confirmation e-mails and invoices. Shopify POS can be used at markets so stock stays in one place.

WooCommerce was rejected: it adds the most maintenance and security responsibility for the least benefit at this size.

## 2. Tech stack

- **Next.js 16** (App Router, React 19, TypeScript, Turbopack) — mostly statically generated pages (fast, cheap to host)
- **Tailwind CSS v4** with design tokens in `src/app/globals.css`
- **Zod** for validating product files and form input (client + server)
- **Markdown** (`gray-matter` + `marked`) for journal and legal pages
- **qrcode** for server-generated QR SVGs
- No database, no CMS subscription. Content lives in the repository as plain files.

## 3. Folder structure

```
content/
  products/*.json          one product per file (_template.json = blank)
  journal/<slug>.<de|en>.md
  legal/<page>.<de|en>.md  drafts with {{tokens}} filled from site config
  events.ts                market calendar
public/
  brand/                   logo SVGs
  images/studio/           founder photography
src/
  app/[locale]/...         all pages (de, en)
  app/api/...              enquiry, contact, newsletter, checkout, withdrawal, ics
  app/sitemap.ts robots.ts icon.svg
  components/              UI components
  config/site.ts           business facts (legal identity, VAT mode, flags)
  config/navigation.ts     all internal routes in one place
  i18n/de.ts en.ts         all interface & page copy
  lib/catalog              product schema + loaders
  lib/commerce             basket context, Shopify adapter
  lib/seo.ts               metadata, canonical, hreflang, JSON-LD
  lib/analytics.ts         consent-aware event tracking
  proxy.ts                 language redirect for "/"
scripts/
  qa.mjs                   end-to-end QA (Playwright + axe)
  validate-content.mts     product file validator
```

## 4. Internationalisation

- URLs: `/de/...` (default) and `/en/...`. Visiting `/` redirects to `/de`, or `/en` if the browser's first language is English.
- Path segments are shared between languages (e.g. `/de/shop`, `/en/shop`) to keep maintenance simple; German legal pages keep their German names in both languages (Impressum, Datenschutz).
- Every page has `hreflang` alternates (`de-DE`, `en`, `x-default` → German).
- TypeScript enforces that `en.ts` has exactly the same keys as `de.ts`.

## 5. Commerce flow

```
Product page → "In den Warenkorb" → basket (localStorage, strictly necessary)
  → /checkout
     demo mode:    checkout disabled + notice → "Auswahl als Anfrage senden" → enquiry form (basket summary attached)
     shopify mode: POST /api/checkout → Storefront API cartCreate → redirect to Shopify hosted checkout
Enquiry products (custom work, price on request) → "Dieses Buch anfragen" → /custom-orders?product=…
```

Stock statuses: `in_stock`, `low_stock`, `made_to_order`, `sold_out`, `unique_piece` (quantity selector limits accordingly). Never fake scarcity: `low_stock` must reflect reality.

## 6. Forms

| Form | Endpoint | Without e-mail config | With `RESEND_API_KEY` etc. |
|---|---|---|---|
| Custom order (incl. up to 3 reference images, 5 MB each) | `/api/enquiry` | validates, returns preview, sends nothing | e-mail to founder, Reply-To = customer, images attached |
| Contact | `/api/contact` | same | same |
| Newsletter | `/api/newsletter` | demo success, stores nothing | returns 501 until a provider is implemented (deliberately no fake success) |
| Withdrawal | `/api/withdrawal` | disabled in demo commerce mode | confirmation to customer + copy to founder |

Spam protection: honeypot field + small in-memory rate limit (no third-party CAPTCHA, privacy-friendly).

The enquiry e-mail is formatted for quick reading: reference number, contact block, project, specifications, basket, message, market source tag.

## 7. Adding/editing/deactivating products (founder workflow)

1. Copy `content/products/_template.json` to a new file, e.g. `kp-012-weite-a4.json`.
2. Fill in the fields (see `docs/PRODUCT_CATALOGUE_TEMPLATE.md`). Unknown values stay `null` → shown as "Angabe folgt".
3. Put photos in `public/images/products/<id>/` and reference them in `images[].src`.
4. Set `"active": true`. To hide a product later, set `"active": false` (nothing is deleted).
5. Run `npm run validate:content` (or let the hosting build fail safely with a clear message).
6. Commit — the hosting provider rebuilds automatically.

When Shopify is introduced, products can stay in these files (with `shopifyVariantId` per variant), or the loader in `src/lib/catalog/products.ts` can be swapped to read from Shopify's Storefront API so the founder edits everything in the Shopify app. That swap touches one file.

## 8. Performance & accessibility choices

- Static generation for ~90 routes; only the QR print page renders on demand.
- Self-hosted variable fonts (`next/font`), no icon fonts, inline SVG icons.
- Images through `next/image` (AVIF/WebP, responsive sizes); placeholders are pure CSS (zero bytes of images).
- No third-party scripts until consent.
- Semantic landmarks, skip link, visible focus, `prefers-reduced-motion`, labelled forms with error summary, 44 px touch targets, native `<dialog>` for menu and basket.

# PROJECT_STATUS

_Last updated: 11 December 2026_

## Summary

A complete, working preview of the Komorebi Papercraft website (German + English) runs locally and passes automated QA. It is in **demo mode**: sample products, no payments, forms don't send, search engines blocked. It is ready to show the founder; it is **not** ready to take orders.

## ✅ Implemented

- 70 pages (DE + EN): home, shop with filters/search/sort/availability, 5 collections, 9 sample product pages, custom-order enquiry, about, craft, materials, journal (3 draft articles per language), markets calendar, contact, FAQ, shipping, returns, Impressum, Datenschutz, Widerrufsbelehrung, AGB outline, accessibility statement, electronic withdrawal function, basket, order summary, QR landing page, printable QR card, localised 404
- Brand: linocut sun-ring logo interpretation, warm workshop palette from the founder's bookcloth and prints, du/ich voice, favicon, OG images
- Two real founder photos (workbench stack, market stand) — EXIF/GPS stripped
- Product data system: JSON files + schema validation + template; activate/deactivate flag; sample vs. verified flags
- Basket (localStorage), variant selection, stock statuses, quantity limits, drawer + basket page, order summary
- Checkout: disabled in demo with clear notice and "send as enquiry"; Shopify Storefront API handoff ready behind env vars
- Enquiry form with validation, error summary, reference-image upload, basket attachment, market-source tag; founder-friendly e-mail format; Resend integration behind env vars
- SEO: unique titles/descriptions, canonical, hreflang (de-DE/en/x-default), Open Graph/Twitter, sitemap with alternates, robots, breadcrumbs + BreadcrumbList, Organization/WebSite, Product (verified only), BlogPosting (published only), Event (real events only)
- Consent-gated GA4 with typed events (view_item, add_to_cart, begin_checkout, generate_lead, newsletter_signup, qr_landing, search)
- QA: `scripts/qa.mjs` — 70 pages crawled, 0 broken links, 0 console errors, 0 axe (WCAG 2.2 AA) violations, 7 user flows pass, no horizontal scroll on mobile

## 🟡 Proposed / prepared, not active

- Shopify hosted checkout (needs store + Storefront token + variant IDs)
- E-mail delivery of forms (needs Resend account + verified domain)
- Newsletter (provider not chosen; API returns 501 instead of faking success)
- GA4 (needs measurement ID; consent banner appears automatically once set)
- Withdrawal-function e-mails (active only in live commerce mode)
- Instagram grid uses placeholders (no embed by design — privacy)

## 🔴 Pending owner decisions / inputs

1. Real products: names, prices, sizes, paper, binding, stock, photos (sample products must be removed)
2. Legal identity, address strategy, tax status → `src/config/site.ts`
3. Shipping countries/costs/times, return-cost policy
4. Founder story text and portrait (optional)
5. Confirm "less waste" practices before the section is shown
6. Market dates
7. Hosting choice and domain
8. Professional legal review — see `docs/LEGAL_READINESS_CHECKLIST.md`
9. Optional: scan the original linocut logo for an exact vector

## Known limitations

- Rate limiting is per server instance (fine for low traffic).
- Product URLs are the same in both languages (German slugs).
- Lighthouse was not run in this environment; performance was designed for (static pages, self-hosted fonts, no third-party JS). Run Lighthouse after deployment (see launch checklist).

## Update 11 Dec 2026 — linocut redesign, enquiry-first

- Only real brand asset in use: the hand-carved KOM◯REBI linocut business card. The site's visuals are linocut-style SVG illustrations (`src/components/Linocut.tsx`); founder photos were removed. Stock photos (Unsplash) remain only on Journal articles.
- The 9 sample products were replaced by 5 offerings ("Was ich mache"): Coptic-bound books, notebooks & journals, sketchbooks, commissions, linocut cards & prints. All "Preis auf Anfrage", purchase by enquiry. Founder should confirm this list.
- Forms deliver for real: with `NEXT_PUBLIC_WEB3FORMS_KEY` set they post to Web3Forms; without it they open a prefilled e-mail to komorebi.papercraft@gmail.com. No uploads (Web3Forms free plan); customers send pictures by e-mail.
- Cart, checkout and newsletter are hidden while nothing is sold directly. Sample market dates removed.
- Still required before promoting the site: real Impressum/Datenschutz data (owner name, address), Web3Forms entry in the privacy policy reviewed.

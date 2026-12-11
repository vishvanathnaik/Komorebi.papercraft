# Case study — Komorebi Papercraft website

*A digital foundation for a one-person bookbinding studio in Berlin.*

## The challenge

Komorebi Papercraft makes notebooks, journals, sketchbooks and custom books by hand — Coptic bindings with red thread, cloth-spined case bindings with painted and marbled papers, linocut-printed details. Sales happen almost entirely at markets and exhibitions; Instagram is the only online presence. That works on a market day but leaves no way to:

- find the studio through search ("handgebundenes Notizbuch Berlin"),
- continue a conversation started at the stand,
- order a custom piece without DMs,
- or buy online later without rebuilding everything.

Constraints: no budget for agencies or monthly software, a founder whose time belongs at the bench, German consumer law that has just tightened (withdrawal button from June 2026, green-claims rules from September 2026, packaging rules from August 2026), and — at the start — no product data, prices or professional photos.

## Role

Project initiated by Vizz as a surprise for the founder; strategy, design, copy and engineering produced with Claude (AI) as the build partner. Business facts, prices and legal identity are deliberately left for the founder.

## Approach

**1. Brand from what already exists.** Instead of inventing a "Japanese-minimal" template, the identity was grounded in the founder's own work found on Instagram: the hand-carved linocut sun ring ("KOM◯REBI") became the logo direction; ochre, olive and rust from the prints and navy/bottle-green/burgundy from the bookcloth became accent colours; the founder's line „Deine Idee, mein Erschaffen" became the custom-order headline; the German voice switched to *du/ich* to match.

**2. Commerce sized to the business.** Shopify, WooCommerce and an enquiry-based catalogue were compared on cost, maintenance and the founder's time. Result: a two-phase plan — enquiry-first catalogue now (zero running cost, custom work at the centre), Shopify hosted checkout later through an adapter that is already built. The basket works today but never pretends to take payment.

**3. Honesty as a design rule.** Unknown specs show "Angabe folgt". Sample products carry a visible "Beispiel" label and are excluded from search engines and structured data. No reviews, no countdowns, no green claims — the materials page explains why.

**4. Offline → online.** A fast QR landing page and a printable A6 QR card with per-market tags connect the stand to the shop; the tag travels into enquiry e-mails so the founder can see which market led to which commission — even without analytics consent.

**5. Legal readiness, not legal theatre.** Research from official sources became a checklist with owner actions and open questions for a professional. The electronic withdrawal function (§ 356a BGB) is built as specified (two steps, minimal data, timestamped confirmation) but stays off until online contracts exist.

## Implementation

Next.js 16 + TypeScript + Tailwind v4; statically generated German and English pages with hreflang; products as validated JSON files (no database, no CMS fee); Markdown for journal and legal drafts; consent-gated GA4 with typed e-commerce and lead events; Shopify Storefront API and Resend e-mail behind environment variables; Playwright + axe QA script.

## Outcomes (measured so far)

| Measure | Result |
|---|---|
| Pages | 70 (DE + EN) |
| Automated QA | 0 broken internal links, 0 console errors |
| Accessibility (axe, WCAG 2.2 A/AA rules) | 0 violations across all 70 pages |
| User flows tested | 7/7 pass (shop filtering, basket → disabled checkout → enquiry, form validation & submission, language switch, redirects, 404, keyboard skip link) |
| Mobile | No horizontal overflow on tested pages |

**Not yet measurable:** traffic, enquiries, conversion, search rankings, revenue. The site has not launched. After launch, track: enquiries per month (by source tag), Search Console impressions/clicks for target queries, QR scans per market, newsletter sign-ups. No outcome is claimed until it is measured.

## What's next

Real product data and photography with the founder → legal review → domain → Search Console → first market with the QR card → decide on Shopify once online demand is visible.

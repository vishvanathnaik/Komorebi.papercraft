# SEO implementation report

## Technical SEO (implemented)

| Item | Implementation |
|---|---|
| Semantic HTML | One `<h1>` per page (verified by QA crawl), landmarks (`header`, `nav`, `main`, `footer`), lists, `<time>`, `<dl>` for specs |
| URLs | `/de/shop/sketchbooks`, `/de/products/<german-slug>`, `/de/journal/<slug>` — short, readable, stable |
| Titles & descriptions | Unique per page from `src/i18n/*.ts` and product `seo` fields; title template `%s · Komorebi Papercraft` |
| Canonical | Absolute canonical on every page (`src/lib/seo.ts`) |
| hreflang | `de-DE`, `en`, `x-default` (→ German) in `<head>` and in `sitemap.xml` |
| Sitemap | `/sitemap.xml` — only indexable pages: excludes sample products, draft articles, draft legal pages, basket, checkout, QR pages |
| robots.txt | Blocks everything while `NEXT_PUBLIC_ALLOW_INDEXING=false`; when true allows all except `/api`, basket, checkout, QR landing |
| Indexability controls | `noindex` on sample products, draft posts, draft legal pages, basket, checkout, QR pages, withdrawal page |
| Open Graph / Twitter | Per page; generated 1200×630 brand image per language; product pages use the first product photo once available |
| Structured data | Organization + WebSite (all pages), BreadcrumbList, Product+Offer (**only `verified` products**), BlogPosting (published posts), Event (real market dates) |
| Images | `next/image` (AVIF/WebP, responsive `sizes`), descriptive bilingual alt text fields per image |
| Performance | Static generation, self-hosted fonts, zero third-party JS before consent |
| Internal linking | Breadcrumbs, collection pills, related products, footer collections, CTAs between craft ↔ shop ↔ custom orders, journal → shop |
| Search Console | `NEXT_PUBLIC_GSC_VERIFICATION` adds the verification meta tag |

## Deliberately not done

- **FAQPage schema** — Google shows FAQ rich results mainly for authoritative government/health sites; and several answers are placeholders.
- **Review/AggregateRating schema** — there are no real reviews. Never add invented ones.
- **LocalBusiness schema** — no public address/opening hours yet. Add once the founder decides (only if there is a visitable place).

## Before launch

1. Replace samples with verified products (`verified: true`) and real photos.
2. Publish (un-draft) reviewed journal articles.
3. Set `NEXT_PUBLIC_SITE_URL` to the real domain, then `NEXT_PUBLIC_ALLOW_INDEXING=true`.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
5. Test a product page with Google's Rich Results Test.
6. Link the website in the Instagram bio and Google Business Profile (if eligible).

## Measuring

No search volume or ranking data has been invented. After launch, use Search Console (queries, impressions, CTR, position) for 8–12 weeks before changing keyword priorities.

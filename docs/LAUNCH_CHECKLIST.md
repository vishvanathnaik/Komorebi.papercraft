# Launch checklist

## Content
- [ ] All `sample-*.json` products removed or replaced; real products `verified: true`
- [ ] Real prices, sizes, paper, binding, stock for every product
- [ ] At least one real photo per product (front), ideally 3–5
- [ ] Founder story written (About me), portrait optional
- [ ] Behind-the-scenes text on homepage
- [ ] Materials page: placeholders replaced with verified info; "less waste" confirmed or left hidden
- [ ] FAQ placeholders answered (lead times, shipping countries, collection)
- [ ] Journal articles reviewed in founder's voice, `draft: false`
- [ ] Market dates in `content/events.ts`, samples deleted
- [ ] English texts checked by a fluent speaker
- [ ] Logo: optional vector from scanned linocut

## Legal (professional review required)
- [ ] Legal identity + address in `src/config/site.ts`; `vatMode` set
- [ ] Impressum, Datenschutz, Widerrufsbelehrung, AGB reviewed and finalised; draft banners removed
- [ ] Shipping & returns pages complete
- [ ] LUCID registration + dual-system contract
- [ ] GPSR: manufacturer info on product pages + product labels
- [ ] Withdrawal function tested end-to-end (live mode)
- [ ] AVVs with hosting, e-mail, newsletter, Shopify

## Technical
- [ ] Domain connected, HTTPS working
- [ ] `NEXT_PUBLIC_SITE_URL` = live domain
- [ ] E-mail delivery tested (enquiry, contact) incl. image attachments
- [ ] Checkout decision: stay enquiry-only, or Shopify connected and test order placed + refunded
- [ ] GA4 + consent tested (no requests to Google before opt-in — check DevTools Network)
- [ ] `node scripts/qa.mjs https://<domain>` passes
- [ ] Lighthouse mobile ≥ 90 on Performance, Accessibility, Best Practices, SEO for `/de`, `/de/shop`, a product page
- [ ] QR card printed and scanned on two phones

## Go live
- [ ] Owner's explicit approval
- [ ] `NEXT_PUBLIC_ALLOW_INDEXING=true`, redeploy
- [ ] Search Console verified, sitemap submitted
- [ ] Instagram bio link updated (with UTM)
- [ ] Announce: Instagram post/story, next market

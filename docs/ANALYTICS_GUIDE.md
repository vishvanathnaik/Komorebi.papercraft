# Analytics implementation guide

## Principles

- **Nothing non-essential loads without opt-in.** Until `NEXT_PUBLIC_GA4_ID` is set, no banner appears and no tracking code exists on the page. Once set, the banner asks first; GA4 loads only after "Statistik erlauben".
- Equal-weight choices; consent can be changed any time via footer "Cookie-Einstellungen". Rejecting deletes `_ga*` cookies.
- Google Signals and ad personalisation are disabled in the config.

## Setup (GA4)

1. Create a GA4 property (analytics.google.com) → Data stream "Web" → copy the Measurement ID (`G-XXXXXXX`).
2. In GA4 Admin: Data retention → choose (e.g. 2 months) and record it in the privacy policy; disable Google signals; set IP/region settings as advised.
3. Accept Google's data processing terms (Admin → Account settings).
4. Set `NEXT_PUBLIC_GA4_ID=G-XXXXXXX` in the hosting environment and redeploy.
5. Update the privacy policy section 6.
6. Mark `generate_lead` and `newsletter_signup` as key events in GA4.

## Events (implemented in `src/lib/analytics.ts`)

| Event | Fired when | Parameters |
|---|---|---|
| `view_item` | Product page viewed | item_id, item_name, item_category, value, currency |
| `add_to_cart` | Product added to basket | item_id, item_name, item_variant, value, quantity, currency |
| `begin_checkout` | Order summary opened with items | value, items, mode (demo/shopify), currency |
| `generate_lead` | Custom order / basket enquiry / contact form sent | form, source (market tag) |
| `newsletter_signup` | Newsletter form submitted | location (home, qr) |
| `qr_landing` | QR landing page opened | event (market tag) |
| `search` | Shop search used (debounced) | search_term |

Purchases are tracked by Shopify itself once its checkout is active (Shopify → Online Store → Preferences / Customer events; respect consent there too).

## UTM convention

`utm_source` = where (qr, instagram, newsletter, flyer) · `utm_medium` = type (print, social, email) · `utm_campaign` = specific (adventsmarkt-2026, launch-2027). Lowercase, dashes, no spaces.

Examples:
- Instagram bio: `?utm_source=instagram&utm_medium=social&utm_campaign=bio`
- Newsletter: `?utm_source=newsletter&utm_medium=email&utm_campaign=2027-01`

## Google Search Console

1. search.google.com/search-console → Add property → URL prefix `https://<domain>/`.
2. Choose "HTML tag", copy the `content` value → `NEXT_PUBLIC_GSC_VERIFICATION` → redeploy → Verify. (Or DNS verification for a Domain property.)
3. Sitemaps → submit `sitemap.xml` (only after `NEXT_PUBLIC_ALLOW_INDEXING=true`).
4. Check "Pages" for indexing issues after a week.

## Newsletter

`/api/newsletter` currently runs in demo mode. To go live: choose a provider with double opt-in and an EU-compliant DPA (e.g. Brevo, CleverReach, Mailchimp, Buttondown), implement the single API call in `src/app/api/newsletter/route.ts`, set `NEWSLETTER_*` env vars, and update the privacy policy.

## Privacy-friendly alternative

If the founder prefers no consent banner at all, a cookieless tool (e.g. Plausible, hosted in the EU, paid) can be swapped in for GA4 — but have the professional confirm the § 25 TDDDG assessment first.

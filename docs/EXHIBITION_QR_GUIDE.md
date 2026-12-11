# Exhibition & market guide (offline → online)

## What's built

| Feature | Where |
|---|---|
| Market calendar (upcoming/past, .ics download, Event schema) | `/de/markets`, data in `content/events.ts` |
| Next markets on the homepage | Home → "Auf Märkten" |
| QR landing page — fast, single column, no heavy images, not indexed | `/de/hallo` (`/en/hallo`) |
| Printable QR card (A6) with optional market tag | `/de/hallo/print?event=<tag>` |
| Market tag carried into enquiries ("Quelle/Markt" line in the e-mail) | `?ref=<tag>` |
| UTM tags in the QR link for GA4 | `utm_source=qr&utm_medium=print&utm_campaign=<tag>` |
| Instagram follow CTA | QR page, homepage, footer, markets page |

## Before a market

1. Add the date to `content/events.ts` (name, date(s), venue, city, opening hours, stand number, official URL). Delete `sample` entries.
2. Make sure `NEXT_PUBLIC_SITE_URL` is the live domain (the print page warns if it is still localhost).
3. Open `/de/hallo/print`, type a tag like `adventsmarkt-2026`, click **Code aktualisieren**, then **Drucken** (or **SVG herunterladen** for a print shop).
4. Test-scan the printed card with two different phones.

Tag convention: `<event>-<yyyy>` lowercase with dashes, e.g. `kunsthaus-winter-2026`, `paper-fair-2027`.

## Ideas for the stand

- QR card in a small frame next to the cash box: "Scannen & stöbern".
- Sticker with the QR code inside each sold book / on the packaging card.
- Linocut-printed business cards with a QR sticker on the back.
- "Buch nach Wunsch" sign: custom orders are the best reason to continue online.

## Measuring a market's effect (honestly)

- GA4 (with consent only): sessions with `utm_campaign=<tag>`, `qr_landing` events by `event` parameter.
- Enquiries: the e-mail shows "Quelle/Markt: <tag>" when the visitor came via the QR code (works without analytics consent).
- Instagram follower change on market days (manual).
- Note: consent-based analytics will under-count — treat numbers as a minimum.

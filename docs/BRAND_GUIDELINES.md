# Komorebi Papercraft — brand guidelines (v0.1, draft for founder review)

## 1. Positioning

**For** people who keep notebooks, sketch, journal or want a gift that is clearly made by a person,
**Komorebi Papercraft** is a one-person bookbinding studio in Berlin
**that** makes notebooks, journals, sketchbooks and custom books by hand — Coptic and case bindings, colourful cloth and painted papers, linocut details —
**unlike** mass-produced stationery, every book carries visible traces of the hand and can be made to order.

Tagline: **„Langsam gemachte Bücher. Für Geschichten, die bleiben."** / *Books made slowly. Stories kept forever.*
Custom-work line (the founder's own words, from Instagram): **„Deine Idee, mein Erschaffen."**

## 2. Brand story (short)

Komorebi is the Japanese word for sunlight filtering through leaves — a moment you stop for. The studio borrows the idea, not the imagery: no cherry blossoms, no brush-script Japanese. What carries over is *attention*: the light on a stack of paper, the rhythm of stitches, a sun carved by hand into linoleum.

## 3. Mission & values

Mission: make books that are used, kept and passed on — and make it easy to order one that exists only once.

| Value | What it means in practice |
|---|---|
| Sorgfalt vor Tempo | Fewer, better books; honest lead times |
| Ehrlichkeit | Specs and materials only when confirmed; no green claims without proof; no fake scarcity or reviews |
| Nähe | A real person answers; markets as the heart of the brand |
| Benutzt werden | Books are tools; imperfection is part of the craft |

## 4. Voice

- German: **du**, first person **ich** — matching the founder's Instagram voice. Legal texts stay formal where the professional advises.
- English: warm British English ("colour", "basket"), first person "I".
- Short sentences, concrete nouns (Faden, Falzbein, Lage), no marketing superlatives, no "elevate/curated/journey".
- Explain craft terms the first time; let the work speak.

✅ „Die Lagen sind von Hand geheftet, damit das Buch flach aufliegt."
❌ „Unsere premium Notizbücher heben dein Schreiberlebnis auf ein neues Level."

## 5. Logo

- **Existing asset:** the founder's hand-carved **linocut sun ring** — "KOM◯REBI" with the O as a circle with radiating rays (seen on the linocut business cards).
- **Website version:** `src/components/Logo.tsx`, `public/brand/komorebi-logo.svg`, `public/brand/komorebi-mark.svg` — a *digital interpretation* of that mark (ring + irregular hand-cut rays + "PAPERCRAFT" below).
- **Next step (recommended):** scan one clean linocut print at 1200 dpi, vectorise it (e.g. Inkscape "Trace Bitmap" or a designer), and replace the SVG paths. The hand-cut irregularity is the point — don't over-smooth it.
- Clear space: at least the ring's diameter on all sides. Minimum size: mark 24 px, wordmark 120 px wide.
- Favicon: `src/app/icon.svg` (sun ring on ochre).

## 6. Colour

Base palette (calm surfaces) + workshop accents taken from the founder's linocut prints and bookcloth.

| Token | Hex | Use |
|---|---|---|
| `washi` | #f5f0e6 | Page background (paper) |
| `washi-deep` | #ebe3d3 | Secondary surfaces |
| `kraft` | #d9ccb4 | Lines, borders |
| `sumi` | #23211d | Text, dark bands |
| `sumi-soft` | #4a463e | Secondary text (AA on washi) |
| `moss` | #47522f | Primary buttons, links |
| `bark` | #6f4e37 | Secondary accent |
| `light` / `light-soft` | #e3b865 / #f3dfb0 | Filtered-light highlights — never body text on washi |
| `thread` | #a4442f | Coptic-thread red: focus ring, small details |
| `ochre` | #c9a24a | Linocut ochre (favicon, accents) |
| `olive` | #8c8a45 | Linocut card stock |
| `rust` | #9c3b25 | Rust linocut print |
| `indigo` | #26365e | Navy bookcloth |
| `bottle` | #1f4a3c | Bottle-green bookcloth |
| `burgundy` | #7a1f2b | Burgundy bookcloth |

Rule: the products bring the colour. The interface stays paper-calm so colourful covers and photos stand out; accents appear as small dots, tags and section fields.

## 7. Typography

- **Newsreader** (serif, variable optical size) — headings, editorial quotes. Italic for the emotional second line.
- **Hanken Grotesk** (sans) — body, UI, the light, wide-spaced wordmark that echoes the linocut lettering.
- Scale: hero 46–74 px, H2 30–42 px, body 17 px, labels 12 px tracked caps (eyebrows only).

## 8. Iconography & illustration

Thin 1.3–1.4 px line icons, round caps, drawn as inline SVG (`StepIllustration.tsx` for bookbinding steps). Future: small linocut-style stamps (needle, bone folder, sun) carved by the founder and scanned — far more authentic than any icon set.

## 9. Photography

See `docs/PHOTOGRAPHY_GUIDE.md`. In short: daylight from the side, real workbench, real hands, colour from the covers, no stock photos.

## 10. Packaging direction

- Plain kraft or grey board envelope/box, one **linocut sun-ring stamp** in ochre or rust, a strip of the cover paper as a band, thread tie.
- Small card: product name, care note, „Deine Idee, mein Erschaffen" for custom pieces, QR to the website, GPSR manufacturer details.
- Avoid plastic fills if practical — but only claim it publicly once true and verifiable (see legal checklist §6).
- Packaging must be registered in LUCID before shipping (legal checklist §7).

## 11. Design tokens

Defined once in `src/app/globals.css` (`@theme`). Tailwind classes follow the token names (`bg-washi`, `text-moss`, `border-kraft`, `bg-rust` …).

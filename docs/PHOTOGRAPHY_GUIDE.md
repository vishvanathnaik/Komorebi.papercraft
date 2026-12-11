# Photography & image guide

**Principle:** real photos of real books, taken by the founder (or a friend), always beat stock photography. Never show stock images as if they were Komorebi products. Until a photo exists, the site shows a labelled placeholder ("Foto folgt") with a shot description.

## Look & light

- **Light:** daylight from the side (a window), morning or late afternoon. The "komorebi" moment: leaf shadows or blinds falling across a book. No flash.
- **Ground:** the real workbench (wood), grey board, kraft paper, linen. The table cloth from the market works too.
- **Colour:** let the covers bring colour; backgrounds stay neutral.
- **Hands:** hands sewing, folding, holding the book — no faces needed.
- **Honesty:** don't edit colours so far that the cover looks different in reality.

## Shot list

| Use | Shots | Ratio |
|---|---|---|
| Homepage hero | Stack of books on the workbench in side light (✅ existing photo used) | 4:5 portrait |
| Product gallery (per product) | 1 front cover · 2 open, lying flat · 3 spine/stitching macro · 4 in hand or with pen for scale · 5 colour variants together | 4:5 (main), 1:1 (thumbs) |
| Craft close-ups | Bone folder on fold, awl piercing, needle + thread, Coptic chain stitches, cover being wrapped, books in press | 4:5 |
| Lifestyle | Notebook on café table, sketchbook outdoors, guest book at a celebration | 3:2 |
| Exhibition | Stand wide shot (✅ existing photo), detail of display, linocut business cards | 3:2 |
| Behind the scenes | Workbench from above, paper stack, tools | 1:1 and 3:4 |
| Founder (optional) | At the bench, natural, from the side | 4:5 |
| Social preview | Brand-image or best product photo | 1200×630 |

## Technical spec

| | |
|---|---|
| Resolution | Long edge **2000 px** (product main 2000×2500) |
| Format | JPEG quality 80–85 (Next.js serves AVIF/WebP automatically) |
| File size | Aim < 500 KB per upload |
| Colour | sRGB |
| Metadata | **Strip EXIF/GPS** before upload (privacy: phone photos contain location) |
| File names | `kp-012-weite-a4-front.jpg`, `kp-012-weite-a4-open.jpg` — lowercase, dashes, product id first |
| Folder | `public/images/products/<product-id>/` |

## Alt text

Describe what a person would see, in each language, 8–20 words. Include product type naturally; no keyword lists.

- ✅ „Koptisch gebundenes Notizbuch mit rotem Faden, aufgeschlagen auf einem Holztisch"
- ❌ „Notizbuch handgemacht kaufen Berlin Geschenk"
- Decorative images: empty alt (the components handle this).

## Rights

- The founder owns their photos. For photos by friends: written OK to use them commercially.
- Recognisable people (e.g. market visitors): ask permission or crop/blur.

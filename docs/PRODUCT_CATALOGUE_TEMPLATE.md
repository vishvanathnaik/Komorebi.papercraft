# Product catalogue template

Each product is one JSON file in `content/products/`. Start by copying `content/products/_template.json` (files starting with `_` are ignored). After editing, run `npm run validate:content`.

**Golden rule:** if a value isn't confirmed, leave it `null`. The site then shows "Angabe folgt / To be confirmed" rather than a guess.

## Fields

| Field | Type | Example | Notes |
|---|---|---|---|
| `id` | text | `kp-012-weite-a4` | Unique, lowercase, dashes. Never change once live. |
| `slug` | text | `weite-skizzenbuch-a4` | Becomes the URL `/de/products/weite-skizzenbuch-a4`. Use German keywords. |
| `active` | true/false | `true` | `false` hides the product everywhere (deactivate instead of deleting). |
| `sample` | true/false | `false` | `true` only for demo content: shows "Beispiel" label, never indexed. |
| `verified` | true/false | `true` | Founder confirmed all specs → Product structured data (Google rich results) is emitted. |
| `featured` | true/false | `true` | Shown on the homepage (first 4). |
| `category` | one of | `sketchbooks` | `notebooks-journals`, `sketchbooks`, `handbound-books`, `custom-creations`, `paper-crafts` |
| `name` | {de, en} | `{"de":"Weite — Skizzenbuch A4","en":"Weite — A4 Sketchbook"}` | |
| `shortDescription` | {de, en} | one sentence | Used on cards and as fallback description. |
| `description` | {de, en} | paragraphs | Separate paragraphs with a blank line (`\n\n`). `[brackets]` are highlighted as placeholders. |
| `purchaseMode` | `cart` / `enquiry` | `cart` | `enquiry` for custom/price-on-request items. |
| `variants[]` | list | see below | At least one. |
| `variants[].id` | text | `punktraster` | |
| `variants[].label` | {de, en} | `{"de":"Punktraster","en":"Dot grid"}` | |
| `variants[].priceCents` | number / null | `3200` = 32,00 € | Gross price as shown to customers. `null` = price on request. |
| `variants[].stock` | one of | `in_stock` | `in_stock`, `low_stock` (only if true!), `made_to_order`, `sold_out`, `unique_piece` |
| `variants[].shopifyVariantId` | text / null | `gid://shopify/ProductVariant/123` | Only when Shopify is connected. |
| `specs.widthMm` / `heightMm` | number / null | `210` / `297` | Trimmed book size in mm. |
| `specs.formatLabel` | text / null | `A4` | |
| `specs.pageCount` | number / null | `96` | State pages (Seiten), not sheets — or say so in the paper field. |
| `specs.paper` | {de, en} / null | `"Naturweiß, ungestrichen"` | Brand/manufacturer only if known. |
| `specs.paperWeightGsm` | number / null | `120` | |
| `specs.binding` | {de, en} / null | `"Koptische Bindung"` | |
| `specs.cover` | {de, en} / null | `"Halbgewebe, handbemaltes Bezugspapier"` | Only claim "handbemalt" if the founder painted it. |
| `specs.colours` | {de, en} / null | | |
| `specs.materials` | {de, en} / null | | No environmental claims without evidence. |
| `productionTime` | {de, en} / null | `"Versandfertig in 3–5 Werktagen"` | |
| `customisable` | true/false | | |
| `customisationNote` | {de, en} / null | `"Initialen im Linoldruck"` | |
| `images[]` | list | | First image = card + social preview. |
| `images[].src` | path / null | `/images/products/kp-012/front.jpg` | `null` = elegant placeholder. |
| `images[].alt` | {de, en} | `"Skizzenbuch Weite, aufgeschlagen, mit Bleistiftskizze"` | Describe what is visible, no keyword stuffing. |
| `images[].placeholderHint` | text | `"Aufgeschlagen, Draufsicht"` | Shot list hint shown on the placeholder. |
| `seo.title` | {de, en} | ≤ 60 characters | Product + type + "handgebunden". |
| `seo.description` | {de, en} | ≤ 155 characters | What, for whom, what's special. |
| `tags` | list | `["a4","aquarell"]` | Improves shop search. |
| `related` | list of ids | `["kp-003-…"]` | "Passt dazu". |
| `sortOrder` | number | `10` | Lower = earlier. |

## Product description template (German)

> **[Name]** ist ein [Buchart] für [Anlass/Person]. [Ein Satz zu dem, was man fühlt/sieht: Papier, Einband, Farbe.]
>
> Die [Anzahl] Lagen sind [Bindung] gebunden, deshalb [Nutzen: liegt flach / lässt sich bis in den Falz beschreiben]. Das Papier ([Grammatur] g/m², [Oberfläche]) eignet sich für [nur getestete Stifte/Techniken].
>
> Jedes Exemplar ist ein bisschen anders: [Besonderheit, z. B. Bezugspapier aus einer Serie].

English:

> **[Name]** is a [type] for [occasion/person]. [One sensory sentence.] The [n] signatures are [binding], so [benefit]. The paper ([gsm] gsm, [surface]) suits [tested media]. Each copy is slightly different: [detail].

## Spreadsheet option

If the founder prefers a spreadsheet, use these columns in the same order and convert to JSON (a small script can be added later): `id, slug, active, category, name_de, name_en, short_de, short_en, price_eur, stock, width_mm, height_mm, format, pages, paper_de, paper_en, gsm, binding_de, binding_en, cover_de, cover_en, production_de, production_en, customisable, image_1, alt_1_de, alt_1_en`.

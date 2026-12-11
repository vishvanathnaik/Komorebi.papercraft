// One-off generator for the SAMPLE product files. Safe to delete after real products exist.
import fs from "node:fs";
const L = (de, en) => ({ de, en });
const N = { de: null, en: null };
const base = (o) => ({
  active: true, sample: true, verified: false, featured: false, purchaseMode: "cart",
  customisable: false, customisationNote: N, tags: [], related: [], sortOrder: 100, ...o,
});
const img = (hint, deAlt, enAlt) => ({ src: null, alt: L(deAlt, enAlt), placeholderHint: hint });
const products = [
  base({
    id: "sample-lichtung-a5", slug: "lichtung-notizbuch-a5", featured: true, sortOrder: 10,
    category: "notebooks-journals",
    name: L("Lichtung — Notizbuch A5", "Lichtung — A5 Notebook"),
    shortDescription: L("Ein ruhiges Notizbuch für jeden Tag, offen liegend dank Fadenheftung.", "A quiet everyday notebook that lies flat thanks to its sewn binding."),
    description: L(
      "Lichtung ist ein Notizbuch für die Seiten, die man öfter aufschlägt als gedacht: Einkaufslisten neben Gedanken, Skizzen neben Terminen. Die Lagen sind von Hand geheftet, sodass das Buch flach aufliegt und sich bis in den Falz beschreiben lässt.\n\n[BEISPIELTEXT – Gründerin/Gründer ersetzt Beschreibung, Papier, Einband und Maße durch die tatsächlichen Angaben.]",
      "Lichtung is a notebook for the pages you open more often than you expect: shopping lists beside thoughts, sketches beside appointments. The signatures are sewn by hand, so the book lies flat and you can write right into the gutter.\n\n[SAMPLE TEXT – the founder replaces description, paper, cover and dimensions with the actual details.]"),
    variants: [
      { id: "blanko", label: L("Blanko", "Plain"), priceCents: 2800, stock: "in_stock", shopifyVariantId: null },
      { id: "punktraster", label: L("Punktraster", "Dot grid"), priceCents: 2800, stock: "low_stock", shopifyVariantId: null }
    ],
    specs: { widthMm: 148, heightMm: 210, formatLabel: "A5", pageCount: null, paper: N, paperWeightGsm: null,
      binding: L("Fadenheftung (Methode wird bestätigt)", "Sewn binding (method to be confirmed)"), cover: N, colours: N, materials: N },
    productionTime: L("Sofort lieferbar (Beispiel)", "Ready to ship (sample)"),
    images: [
      img("Cover, frontal, auf Leinen", "Notizbuch Lichtung, Vorderseite", "Lichtung notebook, front cover"),
      img("Aufgeschlagen, flach liegend", "Notizbuch Lichtung aufgeschlagen, liegt flach", "Lichtung notebook open, lying flat"),
      img("Detail Rücken & Heftung", "Detail der Fadenheftung am Buchrücken", "Detail of the sewn spine")
    ],
    seo: { title: L("Lichtung – handgebundenes Notizbuch A5", "Lichtung – handbound A5 notebook"),
      description: L("Handgebundenes A5-Notizbuch aus Berlin mit Fadenheftung, liegt flach auf. Beispielprodukt.", "Handbound A5 notebook from Berlin with sewn binding that lies flat. Sample product.") },
    tags: ["notizbuch", "a5", "alltag"], related: ["sample-morgenseiten-journal", "sample-skizzenbuch-quer"]
  }),
  base({
    id: "sample-morgenseiten-journal", slug: "morgenseiten-journal", featured: true, sortOrder: 20,
    category: "notebooks-journals",
    name: L("Morgenseiten — Journal", "Morgenseiten — Journal"),
    shortDescription: L("Ein Journal mit weichem Einband für das Schreiben am frühen Tag.", "A soft-cover journal for writing in the early hours."),
    description: L("[BEISPIELTEXT] Ein Journal für tägliches Schreiben. Die Gründerin/der Gründer ergänzt hier, was dieses Buch besonders macht: Papier, Einbandmaterial und für wen es gedacht ist.",
      "[SAMPLE TEXT] A journal for daily writing. The founder adds here what makes this book special: paper, cover material and who it is meant for."),
    variants: [{ id: "standard", label: L("Standard", "Standard"), priceCents: 3400, stock: "made_to_order", shopifyVariantId: null }],
    specs: { widthMm: null, heightMm: null, formatLabel: null, pageCount: null, paper: N, paperWeightGsm: null, binding: N, cover: N, colours: N, materials: N },
    productionTime: L("Wird nach Bestellung gefertigt – Dauer folgt", "Made to order – lead time to be confirmed"),
    images: [img("Journal im Morgenlicht auf Holztisch", "Journal Morgenseiten auf einem Tisch", "Morgenseiten journal on a table"), img("Innenseiten", "Innenseiten des Journals", "Inside pages of the journal")],
    seo: { title: L("Morgenseiten – handgemachtes Journal", "Morgenseiten – handmade journal"),
      description: L("Handgemachtes Journal aus einer kleinen Berliner Buchbinderei. Beispielprodukt.", "Handmade journal from a small Berlin bindery. Sample product.") },
    related: ["sample-lichtung-a5"]
  }),
  base({
    id: "sample-skizzenbuch-quer", slug: "skizzenbuch-querformat", featured: true, sortOrder: 30,
    category: "sketchbooks",
    name: L("Weite — Skizzenbuch quer", "Weite — Landscape Sketchbook"),
    shortDescription: L("Querformat für Landschaften, Doppelseiten und lange Linien.", "Landscape format for scenery, spreads and long lines."),
    description: L("[BEISPIELTEXT] Ein Skizzenbuch im Querformat. Hier beschreibt die Gründerin/der Gründer, für welche Techniken das Papier geeignet ist (z. B. Bleistift, Tusche, Aquarell) – nur, wenn das geprüft ist.",
      "[SAMPLE TEXT] A landscape sketchbook. Here the founder describes which media the paper suits (e.g. pencil, ink, watercolour) – only once that has been tested."),
    variants: [{ id: "standard", label: L("Standard", "Standard"), priceCents: 3200, stock: "in_stock", shopifyVariantId: null }],
    specs: { widthMm: 210, heightMm: 148, formatLabel: "A5 quer / landscape", pageCount: null, paper: N, paperWeightGsm: null, binding: N, cover: N, colours: N, materials: N },
    productionTime: L("Sofort lieferbar (Beispiel)", "Ready to ship (sample)"),
    images: [img("Skizzenbuch aufgeschlagen mit Zeichnung", "Skizzenbuch Weite im Querformat, aufgeschlagen", "Weite landscape sketchbook, open"), img("Papierkante im Streiflicht", "Papierkante im seitlichen Licht", "Paper edge in raking light")],
    seo: { title: L("Weite – handgebundenes Skizzenbuch im Querformat", "Weite – handbound landscape sketchbook"),
      description: L("Handgebundenes Skizzenbuch im Querformat aus Berlin. Beispielprodukt.", "Handbound landscape sketchbook from Berlin. Sample product.") },
    related: ["sample-lichtung-a5"]
  }),
  base({
    id: "sample-taschenskizzenbuch", slug: "taschen-skizzenbuch", sortOrder: 40,
    category: "sketchbooks",
    name: L("Unterwegs — Taschenskizzenbuch", "Unterwegs — Pocket Sketchbook"),
    shortDescription: L("Klein genug für die Jackentasche, für Skizzen zwischendurch.", "Small enough for a coat pocket, for sketches in between."),
    description: L("[BEISPIELTEXT] Ein kleines Skizzenbuch für unterwegs. Maße, Papier und Einband ergänzt die Gründerin/der Gründer.", "[SAMPLE TEXT] A small sketchbook for being out and about. The founder adds dimensions, paper and cover."),
    variants: [{ id: "standard", label: L("Standard", "Standard"), priceCents: 1800, stock: "sold_out", shopifyVariantId: null }],
    specs: { widthMm: null, heightMm: null, formatLabel: "A6", pageCount: null, paper: N, paperWeightGsm: null, binding: N, cover: N, colours: N, materials: N },
    productionTime: N,
    images: [img("In der Hand, draußen", "Kleines Skizzenbuch in einer Hand", "Small sketchbook held in a hand")],
    seo: { title: L("Unterwegs – Taschenskizzenbuch A6, handgebunden", "Unterwegs – handbound A6 pocket sketchbook"),
      description: L("Kleines, handgebundenes Skizzenbuch für unterwegs. Beispielprodukt.", "Small handbound sketchbook for travel. Sample product.") }
  }),
  base({
    id: "sample-koptisches-buch", slug: "koptisch-gebundenes-buch", featured: true, sortOrder: 50,
    category: "handbound-books", purchaseMode: "cart",
    name: L("Faden — offener Rücken", "Faden — Exposed Spine"),
    shortDescription: L("Ein Buch, das seine Bindung zeigt: sichtbare Heftung, 180° aufschlagbar.", "A book that shows its binding: visible stitching, opens to 180°."),
    description: L("[BEISPIELTEXT] Bei offenem Rücken bleibt die Heftung sichtbar. Ob es sich um koptische Bindung oder eine andere Technik handelt, bestätigt die Gründerin/der Gründer.", "[SAMPLE TEXT] With an exposed spine the stitching stays visible. The founder confirms whether this is Coptic binding or another technique."),
    variants: [
      { id: "naturell", label: L("Naturfarbener Faden", "Natural thread"), priceCents: 4200, stock: "unique_piece", shopifyVariantId: null }
    ],
    specs: { widthMm: null, heightMm: null, formatLabel: null, pageCount: null, paper: N, paperWeightGsm: null, binding: L("Offener Rücken (Technik wird bestätigt)", "Exposed spine (technique to be confirmed)"), cover: N, colours: N, materials: N },
    productionTime: L("Einzelstück (Beispiel)", "One of a kind (sample)"),
    images: [img("Rücken mit sichtbarer Heftung, Makro", "Buchrücken mit sichtbarer Fadenheftung", "Book spine with visible stitching"), img("Vollständig aufgeschlagen", "Buch flach aufgeschlagen", "Book opened flat")],
    seo: { title: L("Faden – Buch mit offenem Rücken, handgebunden", "Faden – handbound exposed-spine book"),
      description: L("Handgebundenes Buch mit sichtbarer Heftung aus Berlin. Beispielprodukt.", "Handbound book with visible stitching from Berlin. Sample product.") },
    related: ["sample-gaestebuch"]
  }),
  base({
    id: "sample-gaestebuch", slug: "gaestebuch-hochzeit", sortOrder: 60,
    category: "custom-creations", purchaseMode: "enquiry", customisable: true,
    customisationNote: L("Namen, Datum oder eine Widmung – Möglichkeiten werden individuell besprochen.", "Names, a date or a dedication – options are discussed individually."),
    name: L("Gästebuch nach Wunsch", "Made-to-order Guest Book"),
    shortDescription: L("Für Hochzeiten, Feste und Orte, an denen Menschen etwas hinterlassen.", "For weddings, celebrations and places where people leave a few words behind."),
    description: L("[BEISPIELTEXT] Ein Gästebuch, gemeinsam geplant: Format, Papier, Einband und Personalisierung. Preis und Fertigungszeit nach Absprache.", "[SAMPLE TEXT] A guest book planned together: format, paper, cover and personalisation. Price and lead time on request."),
    variants: [{ id: "anfrage", label: L("Auf Anfrage", "On request"), priceCents: null, stock: "made_to_order", shopifyVariantId: null }],
    specs: { widthMm: null, heightMm: null, formatLabel: null, pageCount: null, paper: N, paperWeightGsm: null, binding: N, cover: N, colours: N, materials: N },
    productionTime: L("Nach Absprache", "By arrangement"),
    images: [img("Gästebuch auf einem gedeckten Tisch", "Gästebuch auf einem Tisch bei einer Feier", "Guest book on a table at a celebration")],
    seo: { title: L("Personalisiertes Gästebuch – handgebunden in Berlin", "Personalised guest book – handbound in Berlin"),
      description: L("Gästebuch nach Wunsch für Hochzeit oder Fest, handgebunden. Anfrage ohne Verpflichtung.", "Made-to-order guest book for weddings or celebrations, handbound. Enquire without obligation.") },
    related: ["sample-koptisches-buch"]
  }),
  base({
    id: "sample-personalisiertes-notizbuch", slug: "personalisiertes-notizbuch", featured: true, sortOrder: 55,
    category: "custom-creations", purchaseMode: "enquiry", customisable: true,
    customisationNote: L("Initialen, Name oder kurzer Text – Technik wird mit der Gründerin/dem Gründer abgestimmt.", "Initials, a name or short text – technique agreed with the founder."),
    name: L("Notizbuch mit Namen", "Notebook with a Name"),
    shortDescription: L("Ein Notizbuch, das für eine bestimmte Person entsteht.", "A notebook made for one particular person."),
    description: L("[BEISPIELTEXT] Personalisierte Notizbücher als Geschenk. Die Gründerin/der Gründer beschreibt, welche Personalisierungen möglich sind.", "[SAMPLE TEXT] Personalised notebooks as gifts. The founder describes which personalisation options are possible."),
    variants: [{ id: "anfrage", label: L("Auf Anfrage", "On request"), priceCents: null, stock: "made_to_order", shopifyVariantId: null }],
    specs: { widthMm: null, heightMm: null, formatLabel: null, pageCount: null, paper: N, paperWeightGsm: null, binding: N, cover: N, colours: N, materials: N },
    productionTime: L("Nach Absprache", "By arrangement"),
    images: [img("Cover mit Personalisierung, Nahaufnahme", "Notizbuch mit personalisiertem Einband", "Notebook with personalised cover")],
    seo: { title: L("Personalisiertes Notizbuch – handgemacht als Geschenk", "Personalised notebook – handmade gift"),
      description: L("Personalisierte, handgebundene Notizbücher aus Berlin. Jetzt unverbindlich anfragen.", "Personalised handbound notebooks from Berlin. Enquire without obligation.") }
  }),
  base({
    id: "sample-lesezeichen-set", slug: "lesezeichen-set", sortOrder: 70,
    category: "paper-crafts",
    name: L("Lesezeichen — 3er-Set", "Bookmarks — Set of Three"),
    shortDescription: L("Kleine Begleiter aus Papierresten der Werkstatt.", "Small companions made from workshop paper offcuts."),
    description: L("[BEISPIELTEXT] Lesezeichen-Set. Hinweis: Die Aussage „aus Papierresten“ nur verwenden, wenn die Gründerin/der Gründer das bestätigt.", "[SAMPLE TEXT] Bookmark set. Note: only keep the claim 'made from offcuts' if the founder confirms it."),
    variants: [{ id: "gemischt", label: L("Gemischt", "Mixed"), priceCents: 900, stock: "in_stock", shopifyVariantId: null }],
    specs: { widthMm: null, heightMm: null, formatLabel: null, pageCount: null, paper: N, paperWeightGsm: null, binding: N, cover: N, colours: N, materials: N },
    productionTime: L("Sofort lieferbar (Beispiel)", "Ready to ship (sample)"),
    images: [img("Drei Lesezeichen nebeneinander", "Drei Lesezeichen nebeneinander", "Three bookmarks side by side")],
    seo: { title: L("Lesezeichen-Set – handgemacht", "Bookmark set – handmade"),
      description: L("Handgemachte Lesezeichen aus Berlin. Beispielprodukt.", "Handmade bookmarks from Berlin. Sample product.") },
    related: ["sample-lichtung-a5"]
  }),
  base({
    id: "sample-grusskarten", slug: "grusskarten-set", sortOrder: 80,
    category: "paper-crafts",
    name: L("Karten — gefaltet, mit Umschlag", "Cards — folded, with envelopes"),
    shortDescription: L("Für Worte, die auf Papier besser klingen.", "For words that sound better on paper."),
    description: L("[BEISPIELTEXT] Grußkarten-Set. Anzahl, Format und Papier ergänzt die Gründerin/der Gründer.", "[SAMPLE TEXT] Greeting card set. The founder adds quantity, format and paper."),
    variants: [{ id: "set", label: L("Set", "Set"), priceCents: 1400, stock: "low_stock", shopifyVariantId: null }],
    specs: { widthMm: null, heightMm: null, formatLabel: null, pageCount: null, paper: N, paperWeightGsm: null, binding: N, cover: N, colours: N, materials: N },
    productionTime: L("Sofort lieferbar (Beispiel)", "Ready to ship (sample)"),
    images: [img("Karten mit Umschlägen, Draufsicht", "Gefaltete Karten mit Umschlägen", "Folded cards with envelopes")],
    seo: { title: L("Grußkarten-Set – handgemacht in Berlin", "Greeting card set – handmade in Berlin"),
      description: L("Handgemachte Grußkarten mit Umschlag. Beispielprodukt.", "Handmade greeting cards with envelopes. Sample product.") }
  })
];
for (const p of products) fs.writeFileSync(`content/products/${p.id}.json`, JSON.stringify(p, null, 2) + "\n");
console.log("wrote", products.length);

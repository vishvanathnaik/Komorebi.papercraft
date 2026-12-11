import { z } from "zod";

/**
 * Product record schema. Each product lives in one JSON file in /content/products.
 * Fields that the founder has not confirmed yet should be `null` — the site then
 * shows "Angabe folgt / To be confirmed" instead of guessing.
 * Full field reference: docs/PRODUCT_CATALOGUE_TEMPLATE.md
 */

export const CATEGORY_IDS = [
  "notebooks-journals",
  "sketchbooks",
  "handbound-books",
  "custom-creations",
  "paper-crafts",
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

const localized = z.object({ de: z.string().min(1), en: z.string().min(1) });
const localizedOptional = z.object({ de: z.string().nullable(), en: z.string().nullable() });

export const STOCK_STATUSES = ["in_stock", "low_stock", "made_to_order", "sold_out", "unique_piece"] as const;

const imageSchema = z.object({
  /** Path under /public, e.g. "/images/products/kp-001/cover-front.jpg". null = placeholder shown */
  src: z.string().nullable(),
  alt: localized,
  /** Placeholder label shown until a real photo exists */
  placeholderHint: z.string().optional(),
  /** Linocut illustration shown while src is null */
  motif: z.enum(["sun", "needle", "signatures", "coptic", "book", "openbook", "marbled", "cards", "press", "leaves", "awl", "stack", "market"]).optional(),
  tone: z.enum(["olive", "ochre", "rust", "brown", "moss", "indigo", "paper"]).optional(),
  /** Generated book illustration (labelled as such) shown while src is null */
  render: z
    .object({
      kind: z.enum(["book", "pocket", "landscape", "boxset"]),
      pattern: z.enum(["sunset", "lagoon", "forest", "dusk", "marbled", "woodblock", "linen", "ember"]),
      spine: z.string().regex(/^#[0-9a-f]{6}$/i),
      seed: z.number().int().optional(),
      bg: z.string().optional(),
    })
    .optional(),
});

const variantSchema = z.object({
  id: z.string().min(1),
  label: localized,
  /** Price in euro cents. null = price not set yet */
  priceCents: z.number().int().nonnegative().nullable(),
  stock: z.enum(STOCK_STATUSES),
  /** Optional Shopify ProductVariant GID for hosted checkout, e.g. "gid://shopify/ProductVariant/123" */
  shopifyVariantId: z.string().nullable().optional(),
});

export const productSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "lowercase letters, numbers and dashes only"),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  active: z.boolean(),
  /** true = sample/demonstration record. Shown with a visible "Beispiel" label, never in Product schema. */
  sample: z.boolean(),
  /** true = founder has confirmed every specification. Only then is Product structured data emitted. */
  verified: z.boolean(),
  featured: z.boolean().default(false),
  category: z.enum(CATEGORY_IDS),
  name: localized,
  shortDescription: localized,
  description: localized,
  /** Purchase mode: "cart" = can be added to cart; "enquiry" = request via enquiry form */
  purchaseMode: z.enum(["cart", "enquiry"]),
  variants: z.array(variantSchema).min(1),
  specs: z.object({
    widthMm: z.number().nullable(),
    heightMm: z.number().nullable(),
    formatLabel: z.string().nullable(),
    pageCount: z.number().int().nullable(),
    paper: localizedOptional,
    paperWeightGsm: z.number().nullable(),
    binding: localizedOptional,
    cover: localizedOptional,
    colours: localizedOptional,
    materials: localizedOptional,
  }),
  productionTime: localizedOptional,
  customisable: z.boolean(),
  customisationNote: localizedOptional,
  images: z.array(imageSchema).min(1),
  seo: z.object({ title: localized, description: localized }),
  tags: z.array(z.string()).default([]),
  /** Products to show as "goes well with" — list of product ids */
  related: z.array(z.string()).default([]),
  /** Sort weight; lower = earlier */
  sortOrder: z.number().default(100),
});

export type Product = z.infer<typeof productSchema>;
export type ProductVariant = z.infer<typeof variantSchema>;
export type StockStatus = (typeof STOCK_STATUSES)[number];

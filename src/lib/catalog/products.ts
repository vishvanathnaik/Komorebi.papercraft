import "server-only";
import fs from "node:fs";
import path from "node:path";
import { productSchema, type Product, type CategoryId } from "./schema";

const PRODUCTS_DIR = path.join(process.cwd(), "content", "products");

let cache: Product[] | null = null;

/** Loads and validates every product JSON file. Invalid files fail the build with a clear message. */
export function getAllProducts(includeInactive = false): Product[] {
  if (!cache) {
    const files = fs.readdirSync(PRODUCTS_DIR).filter((f) => f.endsWith(".json") && !f.startsWith("_"));
    cache = files.map((file) => {
      const raw = JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, file), "utf8"));
      const parsed = productSchema.safeParse(raw);
      if (!parsed.success) {
        throw new Error(
          `Product file content/products/${file} is invalid:\n` +
            parsed.error.issues.map((i) => `  • ${i.path.join(".")}: ${i.message}`).join("\n"),
        );
      }
      return parsed.data;
    });
    cache.sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id));
  }
  return includeInactive ? cache : cache.filter((p) => p.active);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategoryId): Product[] {
  return getAllProducts().filter((p) => p.category === category);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return getAllProducts().filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const all = getAllProducts();
  const explicit = product.related
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
  const sameCategory = all.filter(
    (p) => p.category === product.category && p.id !== product.id && !explicit.includes(p),
  );
  const others = all.filter((p) => p.id !== product.id && !explicit.includes(p) && !sameCategory.includes(p));
  return [...explicit, ...sameCategory, ...others].slice(0, limit);
}

/** Lowest known price of a product, in cents, or null if no price is set. */
export function lowestPrice(product: Product): number | null {
  const prices = product.variants.map((v) => v.priceCents).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}

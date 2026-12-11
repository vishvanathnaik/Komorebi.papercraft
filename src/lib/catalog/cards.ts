import "server-only";
import { getAllProducts } from "./products";
import { toCardData } from "@/components/ProductCard";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/i18n";
import type { CategoryId } from "./schema";

/** Product cards + precomputed search text for the client-side shop browser. */
export function shopCards(locale: Locale, t: Dictionary, category?: CategoryId) {
  return getAllProducts()
    .filter((p) => !category || p.category === category)
    .map((p, i) => ({
      ...toCardData(p, locale, t),
      order: p.featured ? i - 1000 : i,
      searchText: [p.name.de, p.name.en, p.shortDescription[locale], t.categories[p.category].name, p.specs.formatLabel ?? "", ...p.tags]
        .join(" ")
        .toLowerCase(),
    }));
}

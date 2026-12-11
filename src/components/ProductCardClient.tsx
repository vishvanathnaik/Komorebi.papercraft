"use client";
import { dictionaries } from "@/i18n";
import type { Locale } from "@/lib/i18n";
import { ProductCard, type ProductCardData } from "./ProductCard";

/** Client wrapper so the shop filter can render cards with the shared markup. */
export function ProductCardClient({ p, locale, priority }: { p: ProductCardData; locale: Locale; priority?: boolean }) {
  return <ProductCard p={p} locale={locale} t={dictionaries[locale]} priority={priority} />;
}

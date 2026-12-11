"use client";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { useCart } from "@/lib/commerce/cart";
import { dictionaries } from "@/i18n";
import { formatPrice, href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { track } from "@/lib/analytics";
import type { Product } from "@/lib/catalog/schema";

type Props = {
  locale: Locale;
  product: Pick<Product, "id" | "slug" | "name" | "variants" | "purchaseMode" | "sample" | "category">;
};

export function PurchasePanel({ locale, product }: Props) {
  const t = dictionaries[locale];
  const { add, lines } = useCart();
  const id = useId();
  const firstAvailable = product.variants.find((v) => v.stock !== "sold_out") ?? product.variants[0];
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [qty, setQty] = useState(1);
  const variant = product.variants.find((v) => v.id === variantId) ?? firstAvailable;
  const soldOut = variant.stock === "sold_out";
  const inCart = lines.some((l) => l.key === `${product.id}:${variant.id}`);
  const enquiryHref = `${href(locale, routes.custom)}?product=${encodeURIComponent(product.slug)}`;

  useEffect(() => {
    track({ name: "view_item", params: { item_id: product.id, item_name: product.name.de, item_category: product.category, value: firstAvailable.priceCents ? firstAvailable.priceCents / 100 : undefined, currency: "EUR" } });
  }, [product.id, product.name.de, product.category, firstAvailable.priceCents]);

  if (product.purchaseMode === "enquiry" || variant.priceCents === null) {
    return (
      <div className="space-y-3">
        <Link href={enquiryHref} className="btn btn-primary w-full sm:w-auto">{t.product.enquire}</Link>
        <p className="text-sm text-sumi-soft">{t.product.enquireNote}</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {product.variants.length > 1 ? (
        <fieldset>
          <legend className="field-label">{t.product.variant}</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label key={v.id} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border px-4 text-sm ${v.id === variantId ? "border-sumi bg-washi-deep" : "border-kraft"} ${v.stock === "sold_out" ? "opacity-60" : ""}`}>
                <input type="radio" name={`${id}-variant`} value={v.id} checked={v.id === variantId} onChange={() => setVariantId(v.id)} className="sr-only" />
                {v.label[locale]}
                {v.priceCents !== null && v.priceCents !== firstAvailable.priceCents ? ` · ${formatPrice(v.priceCents, locale)}` : ""}
                {v.stock === "sold_out" ? ` · ${t.stock.sold_out}` : ""}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor={`${id}-qty`} className="field-label">{t.product.quantity}</label>
          <select id={`${id}-qty`} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="field w-24" disabled={soldOut || variant.stock === "unique_piece"}>
            {Array.from({ length: variant.stock === "unique_piece" ? 1 : variant.stock === "low_stock" ? 3 : 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <button
          type="button"
          disabled={soldOut}
          onClick={() =>
            add({ productId: product.id, slug: product.slug, variantId: variant.id, name: product.name, variantLabel: variant.label, priceCents: variant.priceCents!, shopifyVariantId: variant.shopifyVariantId ?? null, sample: product.sample }, qty)
          }
          className="btn btn-primary min-w-52 flex-1 sm:flex-none"
        >
          {soldOut ? t.product.soldOut : t.product.addToCart}
        </button>
      </div>
      {inCart && !soldOut ? <p role="status" className="text-sm text-moss">✓ {t.product.added}</p> : null}
      {soldOut ? <Link href={enquiryHref} className="inline-block text-sm link-quiet">{t.product.soldOutEnquire} →</Link> : null}
    </div>
  );
}

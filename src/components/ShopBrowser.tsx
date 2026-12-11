"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { dictionaries } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { CATEGORY_IDS, type CategoryId } from "@/lib/catalog/schema";
import { ProductCardClient } from "./ProductCardClient";
import type { ProductCardData } from "./ProductCard";
import { track } from "@/lib/analytics";

type Sort = "featured" | "priceAsc" | "priceDesc" | "name";

export function ShopBrowser({ locale, products, activeCategory }: { locale: Locale; products: (ProductCardData & { searchText: string; order: number })[]; activeCategory?: CategoryId }) {
  const t = dictionaries[locale];
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [sort, setSort] = useState<Sort>((sp.get("sort") as Sort) || "featured");
  const [availableOnly, setAvailableOnly] = useState(sp.get("available") === "1");
  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Keep the URL in sync so filtered views can be shared and the back button works
  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (sort !== "featured") params.set("sort", sort);
    if (availableOnly) params.set("available", "1");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    clearTimeout(searchTimer.current);
    if (q.trim().length > 2) searchTimer.current = setTimeout(() => track({ name: "search", params: { search_term: q.trim() } }), 1200);
  }, [q, sort, availableOnly, pathname, router]);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = products.filter((p) => (!needle || p.searchText.includes(needle)) && (!availableOnly || p.stock !== "sold_out"));
    const price = (p: ProductCardData) => p.priceCents ?? Number.POSITIVE_INFINITY;
    list = [...list].sort((a, b) =>
      sort === "priceAsc" ? price(a) - price(b) : sort === "priceDesc" ? (b.priceCents ?? -1) - (a.priceCents ?? -1) : sort === "name" ? a.name.localeCompare(b.name, locale) : a.order - b.order,
    );
    return list;
  }, [products, q, sort, availableOnly, locale]);

  return (
    <div>
      <nav aria-label={t.shop.filterLabel} className="-mx-1 overflow-x-auto pb-2">
        <ul className="flex min-w-max gap-2 px-1">
          <li>
            <Link href={href(locale, routes.shop)} aria-current={!activeCategory ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm ${!activeCategory ? "border-sumi bg-sumi text-washi" : "border-kraft hover:border-sumi"}`}>
              {t.shop.all}
            </Link>
          </li>
          {CATEGORY_IDS.map((c) => (
            <li key={c}>
              <Link href={href(locale, routes.category(c))} aria-current={activeCategory === c ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm ${activeCategory === c ? "border-sumi bg-sumi text-washi" : "border-kraft hover:border-sumi"}`}>
                {t.categories[c].name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 grid gap-4 border-y border-kraft py-5 md:grid-cols-[1fr_auto_auto] md:items-end">
        <div>
          <label htmlFor="shop-search" className="field-label">{t.shop.searchLabel}</label>
          <input id="shop-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.shop.searchPlaceholder} className="field" />
        </div>
        <div>
          <label htmlFor="shop-sort" className="field-label">{t.shop.sortLabel}</label>
          <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field md:w-56">
            {(Object.keys(t.shop.sort) as Sort[]).map((k) => <option key={k} value={k}>{t.shop.sort[k]}</option>)}
          </select>
        </div>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} className="h-4 w-4 accent-moss" />
          {t.shop.availableOnly}
        </label>
      </div>

      <p className="mt-6 text-sm text-sumi-soft" role="status" aria-live="polite">{t.shop.results(visible.length)}</p>

      {visible.length ? (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((p, i) => <li key={p.id} className="flex"><ProductCardClient p={p} locale={locale} priority={i < 2} /></li>)}
        </ul>
      ) : (
        <div className="mt-10 border border-dashed border-kraft p-10 text-center">
          <p className="text-lg">{t.shop.empty}</p>
          <Link href={href(locale, routes.custom)} className="btn btn-primary mt-6">{t.shop.emptyCta}</Link>
        </div>
      )}
    </div>
  );
}

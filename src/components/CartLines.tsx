"use client";
import Link from "next/link";
import { useCart } from "@/lib/commerce/cart";
import { dictionaries } from "@/i18n";
import { formatPrice, href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";

export function CartLines({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = dictionaries[locale];
  const { lines, setQuantity, remove, setDrawerOpen } = useCart();
  return (
    <ul className="divide-y divide-kraft/70">
      {lines.map((l) => (
        <li key={l.key} className={`flex gap-4 ${compact ? "py-4" : "py-6"}`}>
          <div aria-hidden="true" className="komorebi-light h-20 w-16 shrink-0 bg-washi-deep" />
          <div className="flex flex-1 flex-col">
            <div className="flex justify-between gap-3">
              <div>
                <Link href={href(locale, routes.product(l.slug))} onClick={() => setDrawerOpen(false)} className="font-serif text-lg hover:underline">
                  {l.name[locale]}
                </Link>
                <p className="text-sm text-sumi-soft">
                  {l.variantLabel[locale]}
                  {l.sample ? <span className="ml-2 text-[0.7rem] uppercase tracking-wider text-bark">{t.common.sample}</span> : null}
                </p>
              </div>
              <p className="whitespace-nowrap">{formatPrice(l.priceCents * l.quantity, locale)}</p>
            </div>
            <div className="mt-auto flex items-center justify-between pt-2">
              <div className="flex items-center border border-kraft" role="group" aria-label={`${t.product.quantity}: ${l.name[locale]}`}>
                <button type="button" className="h-9 w-9" onClick={() => setQuantity(l.key, l.quantity - 1)} aria-label={t.cart.decrease}>−</button>
                <span className="w-8 text-center tabular-nums" aria-live="polite">{l.quantity}</span>
                <button type="button" className="h-9 w-9" onClick={() => setQuantity(l.key, l.quantity + 1)} aria-label={t.cart.increase}>+</button>
              </div>
              <button type="button" onClick={() => remove(l.key)} className="text-sm link-quiet">{t.cart.remove}</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

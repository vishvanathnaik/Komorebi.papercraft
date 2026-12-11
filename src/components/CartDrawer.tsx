"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/commerce/cart";
import { dictionaries } from "@/i18n";
import { formatPrice, href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { CartLines } from "./CartLines";

export function CartDrawer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const { lines, drawerOpen, setDrawerOpen, subtotalCents, count } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (drawerOpen && !d.open) d.showModal();
    if (!drawerOpen && d.open) d.close();
  }, [drawerOpen]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="cart-title"
      onClose={() => setDrawerOpen(false)}
      onClick={(e) => e.target === ref.current && setDrawerOpen(false)}
      className="m-0 ml-auto h-dvh max-h-dvh w-[min(28rem,94vw)] max-w-none bg-washi p-0 text-sumi backdrop:bg-sumi/40"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-kraft px-6 py-4">
          <h2 id="cart-title" className="font-serif text-2xl">
            {t.cart.title} <span className="text-base text-sumi-soft">({t.cart.itemCount(count)})</span>
          </h2>
          <button type="button" onClick={() => setDrawerOpen(false)} className="inline-flex min-h-11 min-w-11 items-center justify-center">
            <span className="sr-only">{t.nav.close}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sumi-soft">{t.cart.empty}</p>
              <Link href={href(locale, routes.shop)} onClick={() => setDrawerOpen(false)} className="btn btn-outline mt-6">{t.cart.continue}</Link>
            </div>
          ) : (
            <CartLines locale={locale} compact />
          )}
        </div>
        {lines.length > 0 ? (
          <div className="border-t border-kraft px-6 py-5">
            <div className="flex justify-between text-lg">
              <span>{t.cart.subtotal}</span>
              <span>{formatPrice(subtotalCents, locale)}</span>
            </div>
            <p className="mt-1 text-sm text-sumi-soft">{t.cart.shipping}: {t.cart.shippingTbd}</p>
            <Link href={href(locale, routes.checkout)} onClick={() => setDrawerOpen(false)} className="btn btn-primary mt-4 w-full">
              {t.cart.toCheckout}
            </Link>
            <Link href={href(locale, routes.cart)} onClick={() => setDrawerOpen(false)} className="mt-3 block text-center text-sm link-quiet">
              {t.cart.title}
            </Link>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}

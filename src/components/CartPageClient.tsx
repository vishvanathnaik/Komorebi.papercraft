"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/commerce/cart";
import { dictionaries } from "@/i18n";
import { formatPrice, href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { CartLines } from "./CartLines";
import { track } from "@/lib/analytics";

const MODE = process.env.NEXT_PUBLIC_COMMERCE_MODE === "shopify" ? "shopify" : "demo";

export function CartPageClient({ locale, mode }: { locale: Locale; mode: "cart" | "checkout" }) {
  const t = dictionaries[locale];
  const { lines, subtotalCents, count, ready } = useCart();
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "checkout" && ready && lines.length) track({ name: "begin_checkout", params: { value: subtotalCents / 100, items: count, mode: MODE, currency: "EUR" } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, ready]);

  async function goToShopify() {
    setRedirecting(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, lines: lines.map((l) => ({ merchandiseId: l.shopifyVariantId, quantity: l.quantity })) }),
      });
      const json = await res.json();
      if (!res.ok || !json.url) throw new Error(json.error);
      window.location.assign(json.url);
    } catch {
      setRedirecting(false);
      setError(t.common.genericError);
    }
  }

  const title = mode === "checkout" ? t.checkout.title : t.cart.title;
  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="text-4xl md:text-5xl">{title}</h1>
      {!ready ? null : lines.length === 0 ? (
        <div className="mt-10">
          <p className="text-sumi-soft">{t.cart.empty}</p>
          <Link href={href(locale, routes.shop)} className="btn btn-outline mt-6">{t.cart.continue}</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <section aria-label={t.checkout.summary}>
            <CartLines locale={locale} />
            <p className="mt-4 text-xs text-sumi-soft">{t.cart.savedLocally}</p>
          </section>
          <aside className="h-fit border border-kraft p-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl">{t.checkout.summary}</h2>
            <dl className="mt-4 space-y-2">
              <div className="flex justify-between"><dt>{t.cart.subtotal} ({t.cart.itemCount(count)})</dt><dd>{formatPrice(subtotalCents, locale)}</dd></div>
              <div className="flex justify-between gap-4 text-sm text-sumi-soft"><dt>{t.cart.shipping}</dt><dd className="text-right">{t.cart.shippingTbd}</dd></div>
            </dl>

            {mode === "cart" ? (
              <Link href={href(locale, routes.checkout)} className="btn btn-primary mt-6 w-full">{t.cart.toCheckout}</Link>
            ) : MODE === "shopify" ? (
              <>
                <button type="button" onClick={goToShopify} disabled={redirecting} className="btn btn-primary mt-6 w-full">
                  {redirecting ? t.checkout.redirecting : t.checkout.shopifyRedirect}
                </button>
                <p className="mt-3 text-xs text-sumi-soft">{t.checkout.legalNote}</p>
                {error ? <p role="alert" className="field-error">{error}</p> : null}
              </>
            ) : (
              <div className="mt-6 border-l-2 border-light bg-light-soft/50 p-4" role="note">
                <h3 className="font-medium">{t.checkout.disabledTitle}</h3>
                <p className="mt-2 text-sm">{t.checkout.disabledBody}</p>
                <button type="button" disabled aria-disabled="true" className="btn btn-primary mt-4 w-full">{t.checkout.shopifyRedirect}</button>
                <Link href={`${href(locale, routes.custom)}?from=cart`} className="btn btn-outline mt-3 w-full">{t.checkout.sendAsEnquiry}</Link>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

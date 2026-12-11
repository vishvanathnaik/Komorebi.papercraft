import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { CartPageClient } from "@/components/CartPageClient";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: routes.checkout, title: t.checkout.seoTitle, description: t.meta.description, noindex: true });
}
export default async function CheckoutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <CartPageClient locale={locale} mode="checkout" />;
}

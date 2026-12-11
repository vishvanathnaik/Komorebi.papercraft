import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { href, isLocale, LOCALES, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { CATEGORY_IDS, type CategoryId } from "@/lib/catalog/schema";
import { shopCards } from "@/lib/catalog/cards";
import { ShopBrowser } from "@/components/ShopBrowser";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";

type Props = { params: Promise<{ locale: string; category: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CATEGORY_IDS.map((category) => ({ locale, category })));
}

const isCategory = (c: string): c is CategoryId => (CATEGORY_IDS as readonly string[]).includes(c);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isLocale(locale) || !isCategory(category)) return {};
  const c = getDictionary(locale).categories[category];
  return buildMetadata({ locale, path: routes.category(category), title: c.seoTitle, description: c.seoDescription });
}

export default async function CategoryPage({ params }: Props) {
  const { locale: l, category } = await params;
  if (!isCategory(category)) notFound();
  const locale = l as Locale;
  const t = getDictionary(locale);
  const c = t.categories[category];
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[
        { name: t.nav.home, href: href(locale, "/") },
        { name: t.shop.title, href: href(locale, routes.shop) },
        { name: c.name, href: href(locale, routes.category(category)) },
      ]} />
      <div className="mt-8 mb-10">
        <SectionHeading as="h1" eyebrow={t.nav.collections} title={c.name}><p>{c.intro}</p></SectionHeading>
      </div>
      <Suspense>
        <ShopBrowser locale={locale} products={shopCards(locale, t, category)} activeCategory={category} />
      </Suspense>
    </div>
  );
}

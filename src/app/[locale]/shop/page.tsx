import { Suspense } from "react";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { shopCards } from "@/lib/catalog/cards";
import { ShopBrowser } from "@/components/ShopBrowser";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: routes.shop, title: t.shop.seoTitle, description: t.shop.seoDescription });
}

export default async function ShopPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.shop.title, href: href(locale, routes.shop) }]} />
      <div className="mt-8 mb-10">
        <SectionHeading as="h1" eyebrow={t.shop.eyebrow} title={t.shop.title}><p>{t.shop.intro}</p></SectionHeading>
      </div>
      <Suspense>
        <ShopBrowser locale={locale} products={shopCards(locale, t)} />
      </Suspense>
    </div>
  );
}

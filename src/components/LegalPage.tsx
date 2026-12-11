import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { legalTitles, renderLegal, type LegalKey } from "@/lib/legal";
import { Breadcrumbs } from "./Breadcrumbs";

export function legalMetadata(key: LegalKey) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const meta = legalTitles[key];
    // Draft legal pages are kept out of search engines until reviewed
    return buildMetadata({ locale, path: meta.path, title: meta[locale], description: `${meta[locale]} – Komorebi Papercraft`, noindex: meta.draft });
  };
}

export async function LegalPage({ params, k, children }: { params: Promise<{ locale: string }>; k: LegalKey; children?: React.ReactNode }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const meta = legalTitles[k];
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: meta[locale], href: href(locale, meta.path) }]} />
      <h1 className="mt-10 text-4xl md:text-5xl">{meta[locale]}</h1>
      <div className="prose-k mt-10 [&>blockquote]:mb-8 [&>blockquote]:border-thread [&>blockquote]:bg-[#f8e6df] [&>blockquote]:p-4 [&>blockquote]:font-sans [&>blockquote]:text-base [&_table]:w-full [&_td]:border-b [&_td]:border-kraft [&_td]:py-2 [&_th]:border-b [&_th]:border-sumi [&_th]:py-2 [&_th]:text-left"
        dangerouslySetInnerHTML={{ __html: renderLegal(k, locale) }} />
      {children}
    </div>
  );
}

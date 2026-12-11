import { stock } from "@/config/stock-photos";
import { Suspense } from "react";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { emailConfigured } from "@/lib/email";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { WithPlaceholders } from "@/components/Placeholder";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: routes.custom, title: t.custom.seoTitle, description: t.custom.seoDescription });
}

export default async function CustomOrdersPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.customOrders, href: href(locale, routes.custom) }]} />
      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading as="h1" eyebrow={t.custom.eyebrow} title={t.custom.title}><p>{t.custom.intro}</p></SectionHeading>
          <h2 className="mt-10 font-serif text-2xl">{t.custom.howTitle}</h2>
          <ol className="mt-4 space-y-4">
            {t.custom.how.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2.5rem_1fr] gap-2">
                <span className="font-serif text-2xl text-bark">{i + 1}</span>
                <span><strong className="font-medium">{s.t}</strong><br /><span className="text-sumi-soft"><WithPlaceholders text={s.d} /></span></span>
              </li>
            ))}
          </ol>
          <Photo src={stock("leatherFlatlay")} className="mt-10 hidden lg:block" ratio="3/2" tone="bark" alt={t.categories["custom-creations"].name} hint={locale === "de" ? "Personalisiertes Buch, Detail Prägung/Schrift" : "Personalised book, detail of lettering"} placeholderLabel={t.common.photoPlaceholder} />
        </aside>
        <div>
          {!emailConfigured() ? <p className="mb-8 border-l-2 border-light bg-light-soft/50 px-4 py-3 text-sm">{t.common.demoFormNote}</p> : null}
          <Suspense>
            <EnquiryForm locale={locale} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { business } from "@/config/site";
import { staticPageMeta } from "@/lib/page-meta";
import { emailConfigured } from "@/lib/email";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { Ph, WithPlaceholders } from "@/components/Placeholder";

export const generateMetadata = staticPageMeta(routes.contact, (t) => ({ title: t.contact.seoTitle, description: t.contact.seoDescription }));

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.contact, href: href(locale, routes.contact) }]} />
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading as="h1" eyebrow={t.contact.eyebrow} title={t.contact.title}><p>{t.contact.intro}</p></SectionHeading>
          <dl className="mt-10 space-y-5">
            <div><dt className="eyebrow">{t.contact.emailLabel}</dt><dd className="mt-1 text-lg">{business.legal.email ? <a className="underline" href={`mailto:${business.legal.email}`}>{business.legal.email}</a> : <Ph>[{t.common.toBeConfirmed}]</Ph>}</dd></div>
            <div><dt className="eyebrow">{t.contact.instagramLabel}</dt><dd className="mt-1 text-lg"><a className="underline" href={business.instagramUrl} target="_blank" rel="noopener">@{business.instagramHandle}</a></dd></div>
            <div><dt className="eyebrow">{t.contact.locationLabel}</dt><dd className="mt-1"><WithPlaceholders text={t.contact.location} /></dd></div>
          </dl>
        </div>
        <div>
          {!emailConfigured() ? <p className="mb-6 border-l-2 border-light bg-light-soft/50 px-4 py-3 text-sm">{t.common.demoFormNote}</p> : null}
          <ContactForm locale={locale} />
        </div>
      </div>
    </div>
  );
}

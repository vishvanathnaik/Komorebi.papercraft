import Link from "next/link";
import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { staticPageMeta } from "@/lib/page-meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { WithPlaceholders } from "@/components/Placeholder";

export const generateMetadata = staticPageMeta(routes.faq, (t) => ({ title: t.faq.seoTitle, description: t.faq.seoDescription }));

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.faq, href: href(locale, routes.faq) }]} />
      <div className="mt-10"><SectionHeading as="h1" eyebrow={t.faq.eyebrow} title={t.faq.title} /></div>
      <div className="mt-12 grid gap-14 lg:grid-cols-[14rem_1fr]">
        <nav aria-label={t.faq.title} className="hidden lg:block">
          <ul className="sticky top-28 space-y-2">{t.faq.groups.map((g, i) => <li key={g.t}><a href={`#faq-${i}`} className="link-quiet">{g.t}</a></li>)}</ul>
        </nav>
        <div className="space-y-14">
          {t.faq.groups.map((g, i) => (
            <section key={g.t} id={`faq-${i}`} aria-labelledby={`faq-h-${i}`}>
              <h2 id={`faq-h-${i}`} className="text-3xl">{g.t}</h2>
              <div className="mt-4 divide-y divide-kraft border-y border-kraft">
                {g.items.map((it) => (
                  <details key={it.q} className="group py-4">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg [&::-webkit-details-marker]:hidden">
                      {it.q}
                      <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-2 max-w-2xl text-sumi-soft"><WithPlaceholders text={it.a} /></p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <p>{t.contact.intro} <Link href={href(locale, routes.contact)} className="underline">{t.nav.contact}</Link></p>
        </div>
      </div>
    </div>
  );
}

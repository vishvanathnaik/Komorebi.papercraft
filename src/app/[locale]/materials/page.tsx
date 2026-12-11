import Link from "next/link";
import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { staticPageMeta } from "@/lib/page-meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WithPlaceholders } from "@/components/Placeholder";

export const generateMetadata = staticPageMeta(routes.sustainability, (t) => ({ title: t.sustainability.seoTitle, description: t.sustainability.seoDescription }));

export default async function MaterialsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const s = t.sustainability;
  return (
    <article className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.sustainability, href: href(locale, routes.sustainability) }]} />
      <header className="mt-10 max-w-3xl">
        <p className="eyebrow">{s.eyebrow}</p>
        <h1 className="mt-3 text-4xl md:text-6xl">{s.title}</h1>
        <p className="mt-6 font-serif text-xl leading-relaxed md:text-2xl">{s.lead}</p>
      </header>

      <section className="mt-14 bg-moss p-8 text-washi md:p-12">
        <h2 className="text-2xl md:text-3xl">{s.principleTitle}</h2>
        <p className="mt-4 max-w-2xl text-lg text-washi/90">{s.principle}</p>
      </section>

      <div className="mt-14 grid gap-px border border-kraft bg-kraft md:grid-cols-2">
        {s.blocks.map((b) => (
          <section key={b.t} className="bg-washi p-8">
            <h2 className="text-2xl">{b.t}</h2>
            <p className="mt-3 text-sumi-soft"><WithPlaceholders text={b.d} /></p>
          </section>
        ))}
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl">{s.wasteTitle}</h2>
        {s.wasteConfirmed ? (
          <p className="mt-4 text-lg">{s.wasteBody}</p>
        ) : (
          <p className="mt-4"><WithPlaceholders text={`[${s.wastePending}]`} /></p>
        )}
      </section>

      <p className="mt-14 max-w-3xl border-t border-kraft pt-6 text-sm text-sumi-soft">{s.legalNote}</p>
      <Link href={href(locale, routes.faq)} className="mt-6 inline-block link-quiet">{t.nav.faq} →</Link>
    </article>
  );
}

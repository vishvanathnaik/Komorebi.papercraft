import { stock } from "@/config/stock-photos";
import Link from "next/link";
import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { staticPageMeta } from "@/lib/page-meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Photo } from "@/components/Photo";
import { WithPlaceholders } from "@/components/Placeholder";

export const generateMetadata = staticPageMeta(routes.story, (t) => ({ title: t.story.seoTitle, description: t.story.seoDescription }));

export default async function StoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const s = t.story;
  return (
    <article>
      <div className="container-page py-10 md:py-14">
        <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.story, href: href(locale, routes.story) }]} />
        <header className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{s.eyebrow}</p>
            <h1 className="mt-3 text-4xl md:text-6xl">{s.title}</h1>
            <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed md:text-2xl">{s.lead}</p>
          </div>
          <Photo src={stock("craftTable")} ratio="4/5" tone="bark" alt={s.portraitHint} hint={s.portraitHint} placeholderLabel={t.common.photoPlaceholder} priority sizes="(min-width:1024px) 40vw, 100vw" />
        </header>
      </div>

      <section className="border-y border-kraft/70 bg-washi-deep/60">
        <div className="container-page grid gap-8 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <h2 className="text-3xl md:text-4xl">{s.founderTitle}</h2>
          <p className="text-lg leading-relaxed"><WithPlaceholders text={s.founderPlaceholder} /></p>
        </div>
      </section>

      <section className="container-page grid gap-8 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
        <h2 className="text-3xl md:text-4xl">{s.whyTitle}</h2>
        <div className="space-y-5 text-lg leading-relaxed">{s.whyBody.map((p, i) => <p key={i}><WithPlaceholders text={p} /></p>)}</div>
      </section>

      <section className="bg-sumi text-washi">
        <div className="container-page grid gap-8 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <h2 className="text-3xl md:text-4xl">{s.historyTitle}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-washi/85">{s.historyBody.map((p, i) => <p key={i}>{p}</p>)}</div>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl">{s.valuesTitle}</h2>
        <ul className="mt-10 grid gap-px border border-kraft bg-kraft sm:grid-cols-2 lg:grid-cols-4">
          {s.values.map((v, i) => (
            <li key={v.t} className="bg-washi p-6">
              <span className="font-serif text-sm text-bark">0{i + 1}</span>
              <h3 className="mt-3 text-xl">{v.t}</h3>
              <p className="mt-2 text-sumi-soft">{v.d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href={href(locale, routes.craft)} className="btn btn-outline">{t.home.craft.cta}</Link>
          <Link href={href(locale, routes.shop)} className="btn btn-primary">{t.home.hero.primary}</Link>
        </div>
      </section>
    </article>
  );
}

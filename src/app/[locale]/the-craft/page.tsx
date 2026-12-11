import Link from "next/link";
import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { staticPageMeta } from "@/lib/page-meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Photo } from "@/components/Photo";
import { StepIllustration } from "@/components/StepIllustration";

export const generateMetadata = staticPageMeta(routes.craft, (t) => ({ title: t.craft.seoTitle, description: t.craft.seoDescription }));

export default async function CraftPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const c = t.craft;
  return (
    <article className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.craft, href: href(locale, routes.craft) }]} />
      <header className="mt-10 max-w-3xl">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1 className="mt-3 text-4xl md:text-6xl">{c.title}</h1>
        <p className="mt-6 font-serif text-xl leading-relaxed md:text-2xl">{c.lead}</p>
      </header>

      <ol className="mt-16 space-y-20 md:mt-24 md:space-y-28">
        {c.steps.map((s, i) => (
          <li key={s.t} className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="relative">
              <Photo motif={(["stack", "signatures", "awl", "needle", "marbled", "press"] as const)[i % 6]} cardTone={(["ochre", "olive", "rust", "moss", "indigo", "brown"] as const)[i % 6]} seed={i + 21} ratio="4/5" tone={(["light", "moss", "bark"] as const)[i % 3]} alt={s.hint} hint={s.hint} placeholderLabel={t.common.photoPlaceholder} sizes="(min-width:768px) 45vw, 100vw" />
              <StepIllustration step={i} className="absolute -bottom-6 right-4 h-24 w-24 rounded-full border border-kraft bg-washi p-4 text-sumi md:-right-6 md:h-28 md:w-28" />
            </div>
            <div>
              <span className="font-serif text-6xl text-bark md:text-7xl" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-2 text-3xl md:text-4xl"><span className="sr-only">{i + 1}. </span>{s.t}</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-sumi-soft">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-16 max-w-2xl text-sm text-sumi-soft">{c.stepsNote}</p>

      <section className="mt-20 border-t border-kraft pt-12" aria-labelledby="glossary">
        <h2 id="glossary" className="text-3xl">{c.glossaryTitle}</h2>
        <dl className="mt-8 grid gap-8 sm:grid-cols-2">
          {c.glossary.map((g) => (
            <div key={g.t}>
              <dt className="font-serif text-xl">{g.t}</dt>
              <dd className="mt-1 text-sumi-soft">{g.d}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="mt-16 flex flex-wrap gap-3">
        <Link href={href(locale, routes.shop)} className="btn btn-primary">{t.home.hero.primary}</Link>
        <Link href={href(locale, routes.custom)} className="btn btn-outline">{t.home.hero.secondary}</Link>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { formatDate, href, isLocale, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { business } from "@/config/site";
import { getFeaturedProducts } from "@/lib/catalog/products";
import { CATEGORY_IDS } from "@/lib/catalog/schema";
import { stock } from "@/config/stock-photos";
import { Photo } from "@/components/Photo";
import { ProductCard, toCardData } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { NewsletterForm } from "@/components/NewsletterForm";
import { WithPlaceholders } from "@/components/Placeholder";
import { upcomingEvents } from "@/lib/events";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { ...buildMetadata({ locale, path: "/", title: t.home.seoTitle, description: t.meta.description }), title: { absolute: t.home.seoTitle } };
}

export default async function HomePage({ params }: Props) {
  const { locale: l } = await params;
  const locale = l as Locale;
  const t = getDictionary(locale);
  const featured = getFeaturedProducts(4).map((p) => toCardData(p, locale, t));
  const nextEvents = upcomingEvents().slice(0, 2);
  const L = (p: string) => href(locale, p);
  const [line1, line2] = t.home.hero.title.split("\n");

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div aria-hidden="true" className="komorebi-light komorebi-drift pointer-events-none absolute -inset-10 opacity-70" />
        <div className="container-page relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow">{t.home.hero.eyebrow}</p>
            <h1 id="hero-title" className="mt-5 text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.6rem]">
              {line1}
              <br />
              <em className="text-moss">{line2}</em>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-sumi-soft md:text-xl">{t.home.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={L(routes.shop)} className="btn btn-primary">{t.home.hero.primary}</Link>
              <Link href={L(routes.custom)} className="btn btn-outline">{t.home.hero.secondary}</Link>
            </div>
          </div>
          <div className="relative grid grid-cols-6 gap-3">
            <Photo className="col-span-4" src="/images/studio/workbench-book-stack.jpg" ratio="4/5" alt={t.home.hero.imageAlt} hint={t.home.hero.imageHint} placeholderLabel={t.common.photoPlaceholder} priority sizes="(min-width:1024px) 32vw, 66vw" />
            <div className="col-span-2 flex flex-col gap-3 pt-16">
              <Photo src={stock("workshop")} ratio="3/4" tone="moss" alt={t.home.behindTheScenes.hints[1]} hint={t.home.behindTheScenes.hints[1]} placeholderLabel={t.common.photoPlaceholder} sizes="16vw" />
              <Photo src={stock("marbled")} ratio="1/1" tone="bark" alt={t.home.behindTheScenes.hints[2]} hint={t.home.behindTheScenes.hints[2]} placeholderLabel={t.common.photoPlaceholder} sizes="16vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ───── Brand introduction ───── */}
      <section className="border-y border-kraft/70 bg-washi-deep/60" aria-labelledby="intro-title">
        <div className="container-page grid gap-8 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <div>
            <p className="eyebrow">{t.home.intro.eyebrow}</p>
            <h2 id="intro-title" className="mt-3 text-3xl md:text-[2.6rem]">{t.home.intro.title}</h2>
          </div>
          <div className="space-y-5 font-serif text-xl leading-relaxed text-sumi md:text-[1.4rem]">
            {t.home.intro.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* ───── Featured products ───── */}
      <section className="container-page py-20 md:py-28" aria-labelledby="featured-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="featured-title" eyebrow={t.home.featured.eyebrow} title={t.home.featured.title} />
          <Link href={L(routes.shop)} className="link-quiet">{t.home.featured.cta} →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} p={p} locale={locale} t={t} />)}
        </div>
      </section>

      {/* ───── Collections ───── */}
      <section className="container-page pb-20 md:pb-28" aria-labelledby="collections-title">
        <SectionHeading id="collections-title" eyebrow={t.home.collections.eyebrow} title={t.home.collections.title} />
        <ul className="mt-10 grid gap-px overflow-hidden border border-kraft bg-kraft sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_IDS.map((c, i) => (
            <li key={c} className="bg-washi">
              <Link href={L(routes.category(c))} className="group flex h-full min-h-48 flex-col justify-between p-6 transition-colors hover:bg-light-soft/50">
                <span className="flex items-center gap-3 font-serif text-sm text-sumi-soft"><span aria-hidden="true" className={`h-3 w-3 rounded-full ${["bg-rust", "bg-olive", "bg-indigo", "bg-ochre", "bg-bottle"][i]}`} />0{i + 1}</span>
                <span>
                  <span className="block font-serif text-2xl group-hover:underline">{t.categories[c].name}</span>
                  <span className="mt-2 block text-sm text-sumi-soft">{t.categories[c].short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───── Craft story ───── */}
      <section className="bg-sumi text-washi" aria-labelledby="craft-title">
        <div className="container-page grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
          <Photo src={stock("exposedSpine")} tone="deep" ratio="4/5" alt={t.craft.steps[3].hint} hint={t.craft.steps[3].hint} placeholderLabel={t.common.photoPlaceholder} sizes="(min-width:1024px) 45vw, 100vw" />
          <div>
            <p className="eyebrow text-washi/70">{t.home.craft.eyebrow}</p>
            <h2 id="craft-title" className="mt-3 text-3xl md:text-5xl">{t.home.craft.title}</h2>
            <p className="mt-6 max-w-lg text-lg text-washi/80">{t.home.craft.body}</p>
            <ol className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {t.home.craft.steps.map((s, i) => (
                <li key={s} className="border-t border-washi/25 pt-3">
                  <span className="block font-serif text-sm text-light">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-washi/90">{s}</span>
                </li>
              ))}
            </ol>
            <Link href={L(routes.craft)} className="btn mt-10 border border-washi text-washi hover:bg-washi hover:text-sumi">{t.home.craft.cta}</Link>
          </div>
        </div>
      </section>

      {/* ───── Behind the scenes ───── */}
      <section className="container-page py-20 md:py-28" aria-labelledby="bts-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow">{t.home.behindTheScenes.eyebrow}</p>
            <h2 id="bts-title" className="mt-3 text-3xl md:text-[2.6rem]">{t.home.behindTheScenes.title}</h2>
            <p className="mt-5 text-lg text-sumi-soft"><WithPlaceholders text={t.home.behindTheScenes.body} /></p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {t.home.behindTheScenes.hints.map((h, i) => (
              <Photo key={h} src={stock((["craftMat", "leatherFlatlay", "paperSheets"] as const)[i])} ratio={i === 1 ? "3/4" : "1/1"} tone={i === 1 ? "moss" : "light"} alt={h} hint={h} placeholderLabel={t.common.photoPlaceholder} className={i === 1 ? "-mt-10" : ""} sizes="25vw" />
            ))}
          </div>
        </div>
      </section>

      {/* ───── Materials + custom order ───── */}
      <section className="container-page grid gap-6 pb-20 md:pb-28 lg:grid-cols-2">
        <div className="flex flex-col justify-between border border-kraft p-8 md:p-12">
          <div>
            <p className="eyebrow">{t.home.sustainability.eyebrow}</p>
            <h2 className="mt-3 text-3xl">{t.home.sustainability.title}</h2>
            <p className="mt-4 text-sumi-soft">{t.home.sustainability.body}</p>
          </div>
          <Link href={L(routes.sustainability)} className="mt-8 link-quiet">{t.home.sustainability.cta} →</Link>
        </div>
        <div className="relative flex flex-col justify-between overflow-hidden bg-moss p-8 text-washi md:p-12">
          <div aria-hidden="true" className="komorebi-light absolute -inset-10 opacity-25" />
          <div className="relative">
            <p className="eyebrow text-washi/75">{t.home.custom.eyebrow}</p>
            <h2 className="mt-3 text-3xl md:text-4xl">{t.home.custom.title}</h2>
            <p className="mt-4 text-washi/85">{t.home.custom.body}</p>
          </div>
          <Link href={L(routes.custom)} className="btn relative mt-8 self-start bg-washi text-sumi hover:bg-light-soft">{t.home.custom.cta}</Link>
        </div>
      </section>

      {/* ───── Markets ───── */}
      <section className="border-y border-kraft/70 bg-washi-deep/60" aria-labelledby="markets-title">
        <div className="container-page grid gap-10 py-16 md:grid-cols-[1fr_1.4fr] md:py-20">
          <div>
            <p className="eyebrow">{t.home.markets.eyebrow}</p>
            <h2 id="markets-title" className="mt-3 text-3xl md:text-[2.4rem]">{t.home.markets.title}</h2>
            <Link href={L(routes.markets)} className="mt-6 inline-block link-quiet">{t.home.markets.cta} →</Link>
            <Photo className="mt-8" ratio="3/2" src="/images/studio/market-stand-books.jpg" alt={t.home.hero.marketAlt} sizes="(min-width:768px) 40vw, 100vw" />
          </div>
          {nextEvents.length ? (
            <ul className="divide-y divide-kraft border-y border-kraft">
              {nextEvents.map((e) => (
                <li key={e.id} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr]">
                  <time dateTime={e.startDate} className="font-serif text-lg">{formatDate(e.startDate, locale, { day: "numeric", month: "long", year: "numeric" })}</time>
                  <div>
                    <p className="text-lg">{e.name[locale]}</p>
                    <p className="text-sm text-sumi-soft">{e.venue}, {e.city}{e.sample ? ` · ${t.markets.sampleEvent}` : ""}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sumi-soft">{t.home.markets.empty}</p>
          )}
        </div>
      </section>

      {/* ───── Instagram ───── */}
      <section className="container-page py-20 md:py-28" aria-labelledby="ig-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="ig-title" eyebrow={t.home.instagram.eyebrow} title={t.home.instagram.title}>
            <p>{t.home.instagram.body}</p>
          </SectionHeading>
          <a href={business.instagramUrl} target="_blank" rel="noopener" className="btn btn-outline">
            {t.home.instagram.cta}
            <span className="sr-only"> ({locale === "de" ? "öffnet in neuem Tab" : "opens in a new tab"})</span>
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-3 gap-2 md:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i}>
              <Photo ratio="1/1" tone={(["light", "moss", "bark"] as const)[i % 3]} alt={`Instagram ${i + 1}`} placeholderLabel="IG" sizes="16vw" />
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-sumi-soft">{t.home.instagram.note}</p>
      </section>

      {/* ───── Newsletter ───── */}
      <section className="container-page" aria-labelledby="nl-title">
        <div className="relative overflow-hidden bg-sumi px-6 py-14 text-washi md:px-14 md:py-16">
          <div aria-hidden="true" className="komorebi-light absolute -inset-10 opacity-20" />
          <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="eyebrow text-washi/70">{t.home.newsletter.eyebrow}</p>
              <h2 id="nl-title" className="mt-3 text-3xl md:text-4xl">{t.home.newsletter.title}</h2>
              <p className="mt-3 text-washi/80">{t.home.newsletter.body}</p>
            </div>
            <NewsletterForm locale={locale} location="home" tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}

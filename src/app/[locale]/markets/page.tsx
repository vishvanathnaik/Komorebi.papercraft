import Link from "next/link";
import { getDictionary } from "@/i18n";
import { formatDate, href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { staticPageMeta } from "@/lib/page-meta";
import { upcomingEvents, pastEvents, type MarketEvent } from "@/lib/events";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { business } from "@/config/site";

export const generateMetadata = staticPageMeta(routes.markets, (t) => ({ title: t.markets.seoTitle, description: t.markets.seoDescription }));

function EventRow({ e, locale, t }: { e: MarketEvent; locale: Locale; t: ReturnType<typeof getDictionary> }) {
  const range = e.endDate && e.endDate !== e.startDate
    ? `${formatDate(e.startDate, locale, { day: "numeric", month: "long" })} – ${formatDate(e.endDate, locale)}`
    : formatDate(e.startDate, locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <li className="grid gap-3 py-6 md:grid-cols-[14rem_1fr_auto] md:items-baseline">
      <time dateTime={e.startDate} className="font-serif text-xl">{range}</time>
      <div>
        <h3 className="text-xl">{e.name[locale]}</h3>
        <p className="text-sumi-soft">{e.venue}{e.address ? `, ${e.address}` : ""}, {e.city}{e.openingHours ? ` · ${e.openingHours}` : ""}{e.booth ? ` · ${t.markets.booth} ${e.booth}` : ""}</p>
        {e.note ? <p className="mt-1 text-sm text-sumi-soft">{e.note[locale]}</p> : null}
        {e.sample ? <p className="mt-1 text-xs uppercase tracking-wider text-bark">{t.markets.sampleEvent}</p> : null}
      </div>
      {!e.sample ? <a className="text-sm link-quiet" href={`/api/ics/${e.id}`}>{t.markets.addToCalendar}</a> : null}
    </li>
  );
}

export default async function MarketsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const up = upcomingEvents();
  const past = pastEvents();
  const realUpcoming = up.filter((e) => !e.sample);
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.markets, href: href(locale, routes.markets) }]} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <SectionHeading as="h1" eyebrow={t.markets.eyebrow} title={t.markets.title}><p>{t.markets.intro}</p></SectionHeading>
        <Photo ratio="3/2" src="/images/studio/market-stand-books.jpg" alt={t.home.hero.marketAlt} priority sizes="(min-width:1024px) 40vw, 100vw" />
      </div>
      <section className="mt-16" aria-labelledby="up">
        <h2 id="up" className="text-3xl">{t.markets.upcoming}</h2>
        {up.length ? <ul className="mt-4 divide-y divide-kraft border-y border-kraft">{up.map((e) => <EventRow key={e.id} e={e} locale={locale} t={t} />)}</ul> : <p className="mt-4 text-sumi-soft">{t.markets.none}</p>}
      </section>
      {past.length ? (
        <section className="mt-16" aria-labelledby="past">
          <h2 id="past" className="text-2xl">{t.markets.past}</h2>
          <ul className="mt-4 divide-y divide-kraft border-y border-kraft opacity-80">{past.map((e) => <EventRow key={e.id} e={e} locale={locale} t={t} />)}</ul>
        </section>
      ) : null}
      <div className="mt-16 flex flex-wrap items-center gap-4 border border-kraft p-6">
        <p className="text-lg">{t.markets.invite}</p>
        <Link href={href(locale, routes.contact)} className="btn btn-outline">{t.markets.inviteCta}</Link>
        <a href={business.instagramUrl} target="_blank" rel="noopener" className="link-quiet">@{business.instagramHandle}</a>
      </div>
      {realUpcoming.length ? (
        <JsonLd data={realUpcoming.map((e) => ({
          "@context": "https://schema.org", "@type": "Event", name: e.name[locale], startDate: e.startDate, ...(e.endDate ? { endDate: e.endDate } : {}),
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", eventStatus: "https://schema.org/EventScheduled",
          location: { "@type": "Place", name: e.venue, address: { "@type": "PostalAddress", addressLocality: e.city, ...(e.address ? { streetAddress: e.address } : {}), addressCountry: "DE" } },
          organizer: e.url ? { "@type": "Organization", url: e.url, name: e.venue } : undefined,
        }))} />
      ) : null}
    </div>
  );
}

import { Suspense } from "react";
import { QrLink, QrLinkWithRef } from "@/components/QrLinks";
import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { business } from "@/config/site";
import { staticPageMeta } from "@/lib/page-meta";
import { LogoMark } from "@/components/Logo";
import { NewsletterForm } from "@/components/NewsletterForm";
import { QrLandingTracker } from "@/components/QrLandingTracker";
import { upcomingEvents } from "@/lib/events";
import { formatDate } from "@/lib/i18n";

// The QR landing page is intentionally not indexed: it is for visitors arriving from print.
export const generateMetadata = staticPageMeta(routes.qr, (t) => ({ title: t.qr.seoTitle, description: t.meta.description }), { noindex: true });

export default async function QrLanding({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const next = upcomingEvents().find((e) => !e.sample);
  const links = [
    { href: href(locale, routes.shop), ...t.qr.links.shop, external: false },
    { href: href(locale, routes.custom), ...t.qr.links.custom, external: false },
    { href: business.instagramUrl, ...t.qr.links.instagram, external: true },
    { href: href(locale, routes.markets), ...t.qr.links.markets, external: false },
  ];
  return (
    <div className="mx-auto max-w-md px-5 py-10">
      <Suspense><QrLandingTracker /></Suspense>
      <div className="flex justify-center text-sumi"><LogoMark className="h-20 w-20" /></div>
      <h1 className="mt-6 text-center text-3xl">{t.qr.hello}</h1>
      <p className="mt-2 text-center text-sumi-soft">{t.qr.sub}</p>
      <ul className="mt-8 space-y-3">
        {links.map((l) => (
          <li key={l.t}>
            <Suspense fallback={<QrLink {...l} />}><QrLinkWithRef {...l} /></Suspense>
          </li>
        ))}
      </ul>
      {next ? <p className="mt-6 text-center text-sm text-sumi-soft">{t.markets.upcoming}: {next.name[locale]}, {formatDate(next.startDate, locale)}</p> : null}
      <section className="mt-10 border-t border-kraft pt-8" aria-labelledby="qr-nl">
        <h2 id="qr-nl" className="font-serif text-2xl">{t.qr.links.newsletter.t}</h2>
        <p className="mb-4 text-sm text-sumi-soft">{t.qr.links.newsletter.d}</p>
        <NewsletterForm locale={locale} location="qr" />
      </section>
    </div>
  );
}

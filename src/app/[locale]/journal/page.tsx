import { stock } from "@/config/stock-photos";
import Link from "next/link";
import { getDictionary } from "@/i18n";
import { formatDate, href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { staticPageMeta } from "@/lib/page-meta";
import { getPosts } from "@/lib/journal";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { Photo } from "@/components/Photo";

export const generateMetadata = staticPageMeta(routes.journal, (t) => ({ title: t.journal.seoTitle, description: t.journal.seoDescription }));

const journalImages: Record<string, Parameters<typeof stock>[0]> = {
  "papier-laufrichtung": "paperSheets",
  "fadenheftung-oder-klebebindung": "signatures",
  "journaling-ohne-druck": "journalPen",
};
const journalImage = (slug: string) => stock(journalImages[slug] ?? "openBlank");

export default async function JournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const posts = getPosts(locale);
  const [first, ...rest] = posts;
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.nav.journal, href: href(locale, routes.journal) }]} />
      <div className="mt-10"><SectionHeading as="h1" eyebrow={t.journal.eyebrow} title={t.journal.title}><p>{t.journal.intro}</p></SectionHeading></div>
      {first ? (
        <article className="relative mt-14 grid gap-8 border-y border-kraft py-10 md:grid-cols-2 md:items-center">
          <Photo src={journalImage(first.slug)} ratio="3/2" tone="moss" alt={first.title} placeholderLabel={t.common.photoPlaceholder} sizes="(min-width:768px) 50vw, 100vw" />
          <div>
            <p className="eyebrow">{first.category} · <time dateTime={first.date}>{formatDate(first.date, locale)}</time></p>
            <h2 className="mt-3 text-3xl md:text-4xl"><Link href={href(locale, routes.post(first.slug))} className="after:absolute after:inset-0 hover:underline">{first.title}</Link></h2>
            <p className="mt-3 text-lg text-sumi-soft">{first.description}</p>
            <p className="mt-4 text-sm text-sumi-soft">{t.journal.readingTime(first.readingMinutes)}</p>
          </div>
        </article>
      ) : null}
      <ul className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <li key={p.slug}>
            <article className="relative">
              <Photo src={journalImage(p.slug)} ratio="3/2" alt={p.title} placeholderLabel={t.common.photoPlaceholder} sizes="33vw" />
              <p className="eyebrow mt-4">{p.category} · <time dateTime={p.date}>{formatDate(p.date, locale)}</time></p>
              <h2 className="mt-2 text-2xl"><Link href={href(locale, routes.post(p.slug))} className="after:absolute after:inset-0 hover:underline">{p.title}</Link></h2>
              <p className="mt-2 text-sumi-soft">{p.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

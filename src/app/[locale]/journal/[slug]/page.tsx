import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { formatDate, href, isLocale, type Locale } from "@/lib/i18n";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { business } from "@/config/site";
import { allPostSlugs, getPost, getPosts, postLocales } from "@/lib/journal";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return allPostSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = getPost(locale, slug);
  if (!post) return {};
  return buildMetadata({ locale, path: routes.post(slug), title: post.title, description: post.description, type: "article", noindex: post.draft, languages: postLocales(slug) });
}

export default async function PostPage({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const t = getDictionary(locale);
  const post = getPost(locale, slug);
  if (!post) notFound();
  const more = getPosts(locale).filter((p) => p.slug !== slug).slice(0, 2);
  return (
    <article className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[
        { name: t.nav.home, href: href(locale, "/") },
        { name: t.nav.journal, href: href(locale, routes.journal) },
        { name: post.title, href: href(locale, routes.post(slug)) },
      ]} />
      <header className="mx-auto mt-12 max-w-2xl text-center">
        <p className="eyebrow">{post.category} · <time dateTime={post.date}>{formatDate(post.date, locale)}</time> · {t.journal.readingTime(post.readingMinutes)}</p>
        <h1 className="mt-4 text-4xl md:text-5xl">{post.title}</h1>
        <p className="mt-5 font-serif text-xl text-sumi-soft">{post.description}</p>
      </header>
      {post.draft ? <p className="mx-auto mt-8 max-w-2xl border-l-2 border-light bg-light-soft/50 px-4 py-3 text-sm">{t.journal.draftNote}</p> : null}
      <div className="prose-k mx-auto mt-12 text-[1.08rem] leading-relaxed" dangerouslySetInnerHTML={{ __html: post.html }} />
      {more.length ? (
        <aside className="mx-auto mt-20 max-w-2xl border-t border-kraft pt-8">
          <h2 className="eyebrow">{t.journal.allPosts}</h2>
          <ul className="mt-4 space-y-3">
            {more.map((p) => <li key={p.slug}><Link href={href(locale, routes.post(p.slug))} className="font-serif text-xl hover:underline">{p.title}</Link></li>)}
          </ul>
        </aside>
      ) : null}
      {!post.draft ? (
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description,
          datePublished: post.date, inLanguage: locale === "de" ? "de-DE" : "en", mainEntityOfPage: absoluteUrl(href(locale, routes.post(slug))),
          publisher: { "@type": "Organization", name: business.brandName },
        }} />
      ) : null}
    </article>
  );
}

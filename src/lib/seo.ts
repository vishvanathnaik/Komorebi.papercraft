import type { Metadata } from "next";
import { site, business } from "@/config/site";
import { href, LOCALES, ogLocale, type Locale } from "@/lib/i18n";

type BuildMetaInput = {
  locale: Locale;
  /** Path without locale prefix, e.g. "/shop" */
  path: string;
  title: string;
  description: string;
  /** Set true for pages that should never be indexed (cart, checkout, thank-you, QR print) */
  noindex?: boolean;
  /** Absolute or root-relative image for Open Graph */
  image?: string;
  type?: "website" | "article";
  /** Only for pages that exist in a single language */
  languages?: Locale[];
};

export const absoluteUrl = (path: string) => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Unique metadata per page: title, description, canonical, hreflang alternates,
 * Open Graph, Twitter and robots directives.
 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  noindex,
  image,
  type = "website",
  languages = [...LOCALES],
}: BuildMetaInput): Metadata {
  const canonical = absoluteUrl(href(locale, path));
  const alternates: Record<string, string> = {};
  for (const l of languages) alternates[l === "de" ? "de-DE" : "en"] = absoluteUrl(href(l, path));
  if (languages.includes("de")) alternates["x-default"] = absoluteUrl(href("de", path));

  const indexable = site.allowIndexing && !noindex;
  const ogImage = image ?? `/${locale}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical, languages: alternates },
    robots: indexable
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: !noindex, nocache: true },
    openGraph: {
      type,
      url: canonical,
      title,
      description,
      siteName: business.brandName,
      locale: ogLocale[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: ogImage, width: 1200, height: 630, alt: business.brandName }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

/* ───────────── Structured data (JSON-LD) ───────────── */

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: business.brandName,
    url: absoluteUrl(href(locale, "/")),
    logo: absoluteUrl("/brand/komorebi-logo.svg"),
    sameAs: [business.instagramUrl],
    // Address/e-mail intentionally omitted until the owner provides verified details.
    ...(business.legal.email ? { email: business.legal.email } : {}),
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: business.brandName,
    url: absoluteUrl(href(locale, "/")),
    inLanguage: locale === "de" ? "de-DE" : "en",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.url),
    })),
  };
}

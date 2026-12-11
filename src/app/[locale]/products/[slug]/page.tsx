import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { href, isLocale, LOCALES, type Locale } from "@/lib/i18n";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { business } from "@/config/site";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/catalog/products";
import type { Product } from "@/lib/catalog/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductGallery } from "@/components/ProductGallery";
import { PurchasePanel } from "@/components/PurchasePanel";
import { Price, VatNote } from "@/components/Price";
import { StockBadge } from "@/components/StockBadge";
import { ProductCard, toCardData } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { WithPlaceholders } from "@/components/Placeholder";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => getAllProducts().map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProductBySlug(slug);
  if (!isLocale(locale) || !p) return {};
  const img = p.images[0].src;
  return buildMetadata({
    locale,
    path: routes.product(p.slug),
    title: p.seo.title[locale],
    description: p.seo.description[locale],
    image: img ?? undefined,
    // Sample products must never be indexed
    noindex: p.sample,
  });
}

/** schema.org Product — only for founder-verified products with real photos and prices. */
function productJsonLd(p: Product, locale: Locale) {
  const offers = p.variants
    .filter((v) => v.priceCents !== null)
    .map((v) => ({
      "@type": "Offer",
      sku: `${p.id}-${v.id}`,
      price: (v.priceCents! / 100).toFixed(2),
      priceCurrency: "EUR",
      availability:
        v.stock === "sold_out" ? "https://schema.org/SoldOut" : v.stock === "made_to_order" ? "https://schema.org/MadeToOrder" : "https://schema.org/InStock",
      url: absoluteUrl(href(locale, routes.product(p.slug))),
      seller: { "@id": `${absoluteUrl("/")}#organization` },
    }));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name[locale],
    description: p.shortDescription[locale],
    sku: p.id,
    brand: { "@type": "Brand", name: business.brandName },
    image: p.images.filter((i) => i.src).map((i) => absoluteUrl(i.src!)),
    ...(p.specs.materials[locale] ? { material: p.specs.materials[locale] } : {}),
    ...(offers.length ? { offers } : {}),
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const t = getDictionary(locale);
  const p = getProductBySlug(slug);
  if (!p) notFound();
  const related = getRelatedProducts(p).map((r) => toCardData(r, locale, t));
  const prices = p.variants.map((v) => v.priceCents).filter((x): x is number => x !== null);
  const stock = (p.variants.find((v) => v.stock !== "sold_out") ?? p.variants[0]).stock;
  const tbc = <span className="text-sumi-soft italic">{t.common.toBeConfirmed}</span>;
  const val = (v: string | number | null | undefined, suffix = "") => (v === null || v === undefined || v === "" ? tbc : <>{v}{suffix}</>);
  const dims = p.specs.widthMm && p.specs.heightMm ? `${p.specs.widthMm} × ${p.specs.heightMm} mm` : null;

  const specs: [string, React.ReactNode][] = [
    [t.product.format, val(p.specs.formatLabel)],
    [t.product.dimensions, val(dims)],
    [t.product.pages, val(p.specs.pageCount)],
    [t.product.paper, val(p.specs.paper[locale])],
    [t.product.paperWeight, val(p.specs.paperWeightGsm, " g/m²")],
    [t.product.binding, val(p.specs.binding[locale])],
    [t.product.cover, val(p.specs.cover[locale])],
    [t.product.colours, val(p.specs.colours[locale] ?? (p.variants.length > 1 ? p.variants.map((v) => v.label[locale]).join(", ") : null))],
    [t.product.materials, val(p.specs.materials[locale])],
    [t.product.productionTime, val(p.productionTime[locale])],
    [t.product.customisable, p.customisable ? <>{t.product.yes}{p.customisationNote[locale] ? ` – ${p.customisationNote[locale]}` : ""}</> : "–"],
  ];
  // Only show details the founder has actually confirmed — no "to be confirmed" rows
  const shownSpecs = specs.filter(([, v]) => v !== tbc && v !== "–");

  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[
        { name: t.nav.home, href: href(locale, "/") },
        { name: t.shop.title, href: href(locale, routes.shop) },
        { name: t.categories[p.category].name, href: href(locale, routes.category(p.category)) },
        { name: p.name[locale], href: href(locale, routes.product(p.slug)) },
      ]} />

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery
          images={p.images.map((i) => ({ src: i.src, alt: i.alt[locale], hint: i.placeholderHint, motif: i.motif, tone: i.tone, render: i.render }))}
          renderLabel={t.common.illustrationLabel}
          label={t.product.gallery}
          showLabel={p.images.map((_, i) => t.product.showImage(i + 1))}
          placeholderLabel={t.common.photoPlaceholder}
        />

        <div className="lg:sticky lg:top-28 lg:self-start">
          {p.sample ? (
            <p className="mb-5 border-l-2 border-light bg-light-soft/50 px-4 py-3 text-sm">
              <strong className="mr-1 uppercase tracking-wider">{t.common.sample}:</strong> {t.common.sampleProductNote}
            </p>
          ) : null}
          <Link href={href(locale, routes.category(p.category))} className="eyebrow hover:underline">{t.categories[p.category].name}</Link>
          <h1 className="mt-2 text-4xl md:text-5xl">{p.name[locale]}</h1>
          <p className="mt-3 text-lg text-sumi-soft">{p.shortDescription[locale]}</p>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
            <Price className="font-serif text-3xl" cents={prices.length ? Math.min(...prices) : null} from={new Set(prices).size > 1} locale={locale} t={t} sample={p.sample && prices.length > 0} />
            <StockBadge status={stock} t={t} />
          </div>
          {prices.length ? (
            <p className="mt-1 text-sm text-sumi-soft">
              <VatNote t={t} /> · {t.common.plusShipping} (<Link className="underline" href={href(locale, routes.shipping)}>{t.common.shippingLink}</Link>)
            </p>
          ) : null}

          <div className="mt-8">
            <PurchasePanel locale={locale} product={{ id: p.id, slug: p.slug, name: p.name, variants: p.variants, purchaseMode: p.purchaseMode, sample: p.sample, category: p.category }} />
          </div>

          <div className="mt-10 space-y-4 text-[1.02rem] leading-relaxed">
            {p.description[locale].split(/\n\n+/).map((para, i) => <p key={i}><WithPlaceholders text={para} /></p>)}
          </div>

          {shownSpecs.length ? (<>
          <h2 className="mt-10 font-serif text-2xl">{t.product.details}</h2>
          <dl className="mt-4 divide-y divide-kraft border-y border-kraft text-[0.97rem]">
            {shownSpecs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-3">
                <dt className="text-sumi-soft">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          </>) : null}

          <div className="mt-8 grid gap-4 text-sm text-sumi-soft">
            <p><strong className="font-medium text-sumi">{t.product.shipping}:</strong> {t.product.shippingText}{" "}<Link className="underline" href={href(locale, routes.shipping)}>{t.common.shippingLink}</Link></p>
            <p>{t.product.handmadeNote}</p>
          </div>
        </div>
      </div>

      {related.length ? (
        <section className="mt-24" aria-labelledby="related-title">
          <h2 id="related-title" className="text-3xl">{t.product.related}</h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ProductCard key={r.id} p={r} locale={locale} t={t} />)}
          </div>
        </section>
      ) : null}

      {p.verified && !p.sample ? <JsonLd data={productJsonLd(p, locale)} /> : null}
    </div>
  );
}

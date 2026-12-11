import Link from "next/link";
import { Photo } from "./Photo";
import type { Motif, CardTone } from "./Linocut";
import type { BookRenderSpec } from "./BookRender";
import { Price } from "./Price";
import { StockBadge } from "./StockBadge";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import type { Product } from "@/lib/catalog/schema";
import type { Dictionary } from "@/i18n";

export type ProductCardData = {
  id: string;
  slug: string;
  name: string;
  short: string;
  category: string;
  categoryName: string;
  priceCents: number | null;
  multiplePrices: boolean;
  stock: Product["variants"][number]["stock"];
  sample: boolean;
  image: { src: string | null; alt: string; hint?: string; motif?: Motif; tone?: CardTone; render?: BookRenderSpec };
};

export function toCardData(p: Product, locale: Locale, t: Dictionary): ProductCardData {
  const prices = p.variants.map((v) => v.priceCents).filter((x): x is number => x !== null);
  const available = p.variants.find((v) => v.stock !== "sold_out") ?? p.variants[0];
  return {
    id: p.id,
    slug: p.slug,
    name: p.name[locale],
    short: p.shortDescription[locale],
    category: p.category,
    categoryName: t.categories[p.category].name,
    priceCents: prices.length ? Math.min(...prices) : null,
    multiplePrices: new Set(prices).size > 1,
    stock: available.stock,
    sample: p.sample,
    image: { src: p.images[0].src, alt: p.images[0].alt[locale], hint: p.images[0].placeholderHint, motif: p.images[0].motif, tone: p.images[0].tone, render: p.images[0].render },
  };
}

const categoryTone: Record<string, "light" | "moss" | "rust" | "ochre" | "indigo"> = {
  "notebooks-journals": "light",
  sketchbooks: "moss",
  "handbound-books": "rust",
  "custom-creations": "ochre",
  "paper-crafts": "indigo",
};

export function ProductCard({ p, locale, t, priority }: { p: ProductCardData; locale: Locale; t: Dictionary; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative">
        <Photo tone={categoryTone[p.category] ?? "light"} src={p.image.src} motif={p.image.motif} cardTone={p.image.tone} render={p.image.render} renderLabel={t.common.illustrationLabel} alt={p.image.alt} hint={p.image.hint} placeholderLabel={t.common.photoPlaceholder} ratio="4/5" priority={priority} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
        {p.sample ? (
          <span className="absolute left-3 top-3 rounded-sm bg-sumi px-2 py-0.5 text-[0.68rem] uppercase tracking-wider text-washi">{t.common.sample}</span>
        ) : null}
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="eyebrow text-[0.65rem] sm:text-xs">{p.categoryName}</p>
        <h3 className="mt-1 font-serif text-lg leading-snug sm:text-xl">
          <Link href={href(locale, routes.product(p.slug))} className="after:absolute after:inset-0 group-hover:underline">
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 hidden text-[0.95rem] text-sumi-soft sm:block">{p.short}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[0.95rem]">
          <Price cents={p.priceCents} locale={locale} t={t} from={p.multiplePrices} />
          <StockBadge status={p.stock} t={t} />
        </div>
      </div>
    </article>
  );
}

import type { MetadataRoute } from "next";
import { LOCALES, href } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";
import { routes } from "@/config/navigation";
import { CATEGORY_IDS } from "@/lib/catalog/schema";
import { getAllProducts } from "@/lib/catalog/products";
import { allPostSlugs, postLocales, getPost } from "@/lib/journal";
import { legalTitles } from "@/lib/legal";

/**
 * XML sitemap with hreflang alternates. Only indexable pages are listed:
 * sample products, draft journal posts, draft legal pages, cart/checkout and
 * the QR pages are excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, opts: { priority?: number; changeFrequency?: "weekly" | "monthly" | "yearly"; locales?: readonly ("de" | "en")[] } = {}) =>
    (opts.locales ?? LOCALES).map((l) => ({
      url: absoluteUrl(href(l, path)),
      lastModified: new Date(),
      changeFrequency: opts.changeFrequency ?? "monthly",
      priority: opts.priority ?? 0.6,
      alternates: { languages: Object.fromEntries((opts.locales ?? LOCALES).map((x) => [x === "de" ? "de-DE" : "en", absoluteUrl(href(x, path))])) },
    }));

  const staticPages = [
    entry("/", { priority: 1, changeFrequency: "weekly" }),
    entry(routes.shop, { priority: 0.9, changeFrequency: "weekly" }),
    ...CATEGORY_IDS.map((c) => entry(routes.category(c), { priority: 0.8, changeFrequency: "weekly" })),
    entry(routes.custom, { priority: 0.8 }),
    entry(routes.story, { priority: 0.6 }),
    entry(routes.craft, { priority: 0.6 }),
    entry(routes.sustainability, { priority: 0.5 }),
    entry(routes.journal, { priority: 0.6, changeFrequency: "weekly" }),
    entry(routes.markets, { priority: 0.6, changeFrequency: "weekly" }),
    entry(routes.contact, { priority: 0.5 }),
    entry(routes.faq, { priority: 0.5 }),
    ...Object.values(legalTitles).filter((l) => !l.draft).map((l) => entry(l.path, { priority: 0.2, changeFrequency: "yearly" })),
  ].flat();

  const products = getAllProducts().filter((p) => !p.sample).flatMap((p) => entry(routes.product(p.slug), { priority: 0.8, changeFrequency: "weekly" }));
  const slugs = [...new Set(allPostSlugs().map((s) => s.slug))];
  const posts = slugs
    .filter((s) => postLocales(s).some((l) => !getPost(l, s)?.draft))
    .flatMap((s) => entry(routes.post(s), { priority: 0.5, locales: postLocales(s).filter((l) => !getPost(l, s)?.draft) }));

  return [...staticPages, ...products, ...posts];
}

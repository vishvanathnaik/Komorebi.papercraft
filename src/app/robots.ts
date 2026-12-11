import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Indexing is OFF until NEXT_PUBLIC_ALLOW_INDEXING=true (owner approval + legal review). */
export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/de/cart", "/en/cart", "/de/checkout", "/en/checkout", "/de/hallo", "/en/hallo"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

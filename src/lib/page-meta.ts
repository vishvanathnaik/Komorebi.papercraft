import type { Metadata } from "next";
import { getDictionary, type Dictionary } from "@/i18n";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

/** Helper to create generateMetadata for simple static pages. */
export function staticPageMeta(path: string, pick: (t: Dictionary) => { title: string; description: string }, opts?: { noindex?: boolean }) {
  return async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const { title, description } = pick(getDictionary(locale));
    return buildMetadata({ locale, path, title, description, noindex: opts?.noindex });
  };
}

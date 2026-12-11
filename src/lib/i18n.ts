export const LOCALES = ["de", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "de";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Build an internal URL for a locale: href("en", "/shop") → "/en/shop" */
export function href(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export const otherLocale = (l: Locale): Locale => (l === "de" ? "en" : "de");

export const htmlLang: Record<Locale, string> = { de: "de-DE", en: "en" };
export const ogLocale: Record<Locale, string> = { de: "de_DE", en: "en_GB" };

export function formatPrice(cents: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function formatDate(iso: string, locale: Locale, opts?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-GB", opts ?? { dateStyle: "long" }).format(
    new Date(iso),
  );
}

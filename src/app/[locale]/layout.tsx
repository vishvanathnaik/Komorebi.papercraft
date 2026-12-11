import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoBanner } from "@/components/DemoBanner";
import { LinocutDefs } from "@/components/Linocut";
import { CartDrawer } from "@/components/CartDrawer";
import { ConsentManager } from "@/components/ConsentManager";
import { JsonLd } from "@/components/JsonLd";
import { CartProvider } from "@/lib/commerce/cart";
import { getDictionary } from "@/i18n";
import { href, htmlLang, isLocale, LOCALES } from "@/lib/i18n";
import { isDemo, site } from "@/config/site";
import { routes } from "@/config/navigation";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", style: ["normal", "italic"] });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.siteName, template: `%s · ${t.meta.siteName}` },
    description: t.meta.description,
    applicationName: t.meta.siteName,
    formatDetection: { telephone: false, email: false, address: false },
    verification: site.gscVerification ? { google: site.gscVerification } : undefined,
  };
}

export const viewport: Viewport = { themeColor: "#f5f0e6", width: "device-width", initialScale: 1 };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={htmlLang[locale]} className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-dvh antialiased">
        <LinocutDefs />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-sumi focus:px-4 focus:py-2 focus:text-washi">
          {t.nav.skip}
        </a>
        <CartProvider>
          {isDemo ? <DemoBanner text={t.common.demoBanner} /> : null}
          <Header locale={locale} t={t} />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer locale={locale} t={t} />
          <CartDrawer locale={locale} />
        </CartProvider>
        <ConsentManager gaId={site.ga4Id} privacyHref={href(locale, routes.privacy)} t={t.consent} />
        <JsonLd data={[organizationJsonLd(locale), websiteJsonLd(locale)]} />
      </body>
    </html>
  );
}

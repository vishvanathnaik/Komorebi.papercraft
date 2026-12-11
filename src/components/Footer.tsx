import Link from "next/link";
import { LogoMark } from "./Logo";
import { CookieSettingsButton } from "./ConsentManager";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { CATEGORY_IDS } from "@/lib/catalog/schema";
import { business } from "@/config/site";
import type { Dictionary } from "@/i18n";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const L = (p: string) => href(locale, p);
  const col = (title: string, items: { href: string; label: string }[]) => (
    <div>
      <h2 className="eyebrow mb-4 text-washi/70">{title}</h2>
      <ul className="space-y-2 text-[0.95rem]">
        {items.map((i) => (
          <li key={i.href}><Link href={i.href} className="hover:underline">{i.label}</Link></li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="mt-24 bg-sumi text-washi">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div>
          <p translate="no" className="notranslate flex items-center text-xl font-light tracking-[0.12em] text-washi">
            <span className="sr-only">Komorebi Papercraft</span>
            <span aria-hidden="true">KOM</span>
            <LogoMark className="-mx-1.5 h-12 w-12 text-light" />
            <span aria-hidden="true">REBI</span>
          </p>
          <p className="mt-4 max-w-xs text-washi/80">{t.footer.about}</p>
          <a href={business.instagramUrl} rel="noopener" target="_blank" className="mt-4 inline-flex min-h-11 items-center gap-2 hover:underline">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" /></svg>
            @{business.instagramHandle}
            <span className="sr-only">(Instagram, {locale === "de" ? "öffnet in neuem Tab" : "opens in a new tab"})</span>
          </a>
        </div>
        {col(t.footer.shopTitle, [{ href: L(routes.shop), label: t.shop.title }, ...CATEGORY_IDS.map((c) => ({ href: L(routes.category(c)), label: t.categories[c].name }))])}
        {col(t.footer.studioTitle, [
          { href: L(routes.story), label: t.nav.story },
          { href: L(routes.craft), label: t.nav.craft },
          { href: L(routes.sustainability), label: t.nav.sustainability },
          { href: L(routes.journal), label: t.nav.journal },
          { href: L(routes.markets), label: t.nav.markets },
        ])}
        {col(t.footer.helpTitle, [
          { href: L(routes.custom), label: t.nav.customOrders },
          { href: L(routes.contact), label: t.nav.contact },
          { href: L(routes.faq), label: t.nav.faq },
          { href: L(routes.shipping), label: t.footer.shipping },
          { href: L(routes.returns), label: t.footer.returns },
        ])}
        <div>
          <h2 className="eyebrow mb-4 text-washi/70">{t.footer.legalTitle}</h2>
          <ul className="space-y-2 text-[0.95rem]">
            <li><Link href={L(routes.impressum)} className="hover:underline">{t.footer.impressum}</Link></li>
            <li><Link href={L(routes.privacy)} className="hover:underline">{t.footer.privacy}</Link></li>
            <li><Link href={L(routes.terms)} className="hover:underline">{t.footer.terms}</Link></li>
            <li><Link href={L(routes.withdrawalInfo)} className="hover:underline">{t.footer.withdrawalInfo}</Link></li>
            <li><Link href={L(routes.withdraw)} className="hover:underline">{t.footer.withdrawButton}</Link></li>
            <li><Link href={L(routes.accessibility)} className="hover:underline">{t.footer.accessibility}</Link></li>
            <li><CookieSettingsButton label={t.footer.cookieSettings} /></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-washi/15">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-washi/70 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {business.brandName}. {t.footer.rights}</p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}

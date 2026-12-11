import Link from "next/link";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CartButton } from "./CartButton";
import { MobileMenu } from "./MobileMenu";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import type { Dictionary } from "@/i18n";
import { getAllProducts } from "@/lib/catalog/products";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const primary = [
    { href: href(locale, routes.shop), label: t.nav.shop },
    { href: href(locale, routes.custom), label: t.nav.customOrders },
    { href: href(locale, routes.craft), label: t.nav.craft },
    { href: href(locale, routes.story), label: t.nav.story },
    { href: href(locale, routes.journal), label: t.nav.journal },
    { href: href(locale, routes.markets), label: t.nav.markets },
  ];
  const mobile = [
    ...primary,
    { href: href(locale, routes.sustainability), label: t.nav.sustainability },
    { href: href(locale, routes.faq), label: t.nav.faq },
    { href: href(locale, routes.contact), label: t.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-kraft/70 bg-washi/92 backdrop-blur supports-[backdrop-filter]:bg-washi/80">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Link href={href(locale, "/")} className="shrink-0" aria-label={`${t.meta.siteName} – ${t.nav.home}`}>
          <Logo />
        </Link>
        <nav aria-label={t.nav.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem]">
            {primary.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="inline-flex min-h-11 items-center hover:underline">{it.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <LanguageSwitcher locale={locale} label={t.nav.language} switchTo={t.nav.switchTo} />
          {/* The cart only appears once at least one product can be bought directly */}
          {getAllProducts().some((p) => p.purchaseMode === "cart") ? <CartButton label={t.nav.cart} openLabel={t.cart.open} /> : (
            <Link href={href(locale, routes.custom)} className="btn btn-primary hidden min-h-0 px-4 py-2 text-sm sm:inline-flex">{t.home.process.cta}</Link>
          )}
          <MobileMenu items={mobile} menuLabel={t.nav.menu} closeLabel={t.nav.close} navLabel={t.nav.mainNav} />
        </div>
      </div>
    </header>
  );
}

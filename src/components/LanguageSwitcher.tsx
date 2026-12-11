"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { otherLocale, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale, label, switchTo }: { locale: Locale; label: string; switchTo: string }) {
  const pathname = usePathname() || `/${locale}`;
  const target = otherLocale(locale);
  const targetPath = pathname.replace(/^\/(de|en)(?=\/|$)/, `/${target}`);
  return (
    <Link
      href={targetPath}
      hrefLang={target === "de" ? "de-DE" : "en"}
      lang={target}
      className="inline-flex min-h-11 items-center gap-1 px-2 text-sm tracking-wide link-quiet"
      aria-label={`${label}: ${switchTo}`}
    >
      <span aria-hidden="true">{target.toUpperCase()}</span>
    </Link>
  );
}

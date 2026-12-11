import { formatPrice, type Locale } from "@/lib/i18n";
import { business } from "@/config/site";
import type { Dictionary } from "@/i18n";

export function Price({ cents, locale, t, sample, from, className = "" }: { cents: number | null; locale: Locale; t: Dictionary; sample?: boolean; from?: boolean; className?: string }) {
  if (cents === null) return <span className={className}>{t.common.priceOnRequest}</span>;
  return (
    <span className={className}>
      {from ? `${t.shop.from} ` : ""}
      {formatPrice(cents, locale)}
      {sample ? <span className="ml-2 align-middle text-[0.7rem] uppercase tracking-wider text-bark">{t.common.samplePrice}</span> : null}
    </span>
  );
}

export function VatNote({ t }: { t: Dictionary }) {
  const note =
    business.vatMode === "standard" ? t.common.vatStandard : business.vatMode === "kleinunternehmer" ? t.common.vatKleinunternehmer : t.common.vatUnset;
  return <>{note}</>;
}

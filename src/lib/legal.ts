import "server-only";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { business, site } from "@/config/site";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";

export type LegalKey = "impressum" | "datenschutz" | "widerrufsbelehrung" | "agb" | "shipping" | "returns" | "barrierefreiheit";

export const legalTitles: Record<LegalKey, { de: string; en: string; path: string; draft: boolean }> = {
  impressum: { de: "Impressum", en: "Legal notice (Impressum)", path: routes.impressum, draft: true },
  datenschutz: { de: "Datenschutzerklärung", en: "Privacy policy", path: routes.privacy, draft: true },
  widerrufsbelehrung: { de: "Widerrufsbelehrung", en: "Withdrawal information", path: routes.withdrawalInfo, draft: true },
  agb: { de: "Allgemeine Geschäftsbedingungen", en: "Terms & conditions", path: routes.terms, draft: true },
  shipping: { de: "Versand", en: "Shipping", path: routes.shipping, draft: true },
  returns: { de: "Rückgabe & Widerruf", en: "Returns & withdrawal", path: routes.returns, draft: false },
  barrierefreiheit: { de: "Barrierefreiheit", en: "Accessibility", path: routes.accessibility, draft: false },
};

const ph = (label: string) => `[${label}]`;

/** Fills {{tokens}} with owner data from src/config/site.ts — or a visible placeholder. */
function tokens(locale: Locale): Record<string, string> {
  const l = business.legal;
  const de = locale === "de";
  const vat =
    l.vatId ? `${de ? "Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG" : "VAT ID under § 27a UStG"}: ${l.vatId}`
    : business.vatMode === "kleinunternehmer" ? (de ? "Kleinunternehmer gemäß § 19 UStG – keine USt-IdNr. angegeben." : "Small business under § 19 UStG – no VAT ID stated.")
    : ph(de ? "USt-IdNr. oder Hinweis auf § 19 UStG – mit Steuerberatung klären" : "VAT ID or § 19 UStG note – clarify with tax advisor");
  return {
    brandName: business.brandName,
    city: business.city,
    ownerFullName: l.ownerFullName ?? ph(de ? "Vollständiger Name der Inhaberin/des Inhabers" : "Owner's full legal name"),
    streetAddress: l.streetAddress ?? ph(de ? "Straße und Hausnummer (ladungsfähige Anschrift)" : "Street address (address for service)"),
    postalCode: l.postalCode ?? ph(de ? "PLZ" : "Postcode"),
    email: l.email ?? ph(de ? "E-Mail-Adresse" : "E-mail address"),
    phone: l.phone ?? ph(de ? "Telefonnummer (optional, aber schnelle Kontaktaufnahme muss möglich sein)" : "Phone (optional, but fast contact must be possible)"),
    vatLine: vat,
    tradeRegisterLine: l.tradeRegister ?? ph(de ? "Nur falls im Handelsregister eingetragen – sonst Abschnitt löschen" : "Only if registered – otherwise delete this section"),
    responsibleForContent: l.responsibleForContent ?? ph(de ? "Name und Anschrift – nur nötig bei journalistisch-redaktionellen Inhalten (z. B. Journal); prüfen lassen" : "Name and address – only needed for journalistic-editorial content (e.g. journal); to be checked"),
    withdrawUrl: `${site.url}${href(locale, routes.withdraw)}`,
    withdrawalInfoUrl: href(locale, routes.withdrawalInfo),
  };
}

export function renderLegal(key: LegalKey, locale: Locale): string {
  const md = fs.readFileSync(path.join(process.cwd(), "content", "legal", `${key}.${locale}.md`), "utf8");
  const t = tokens(locale);
  const filled = md.replace(/\{\{(\w+)\}\}/g, (_, k: string) => t[k] ?? `{{${k}}}`);
  const html = marked.parse(filled, { async: false, breaks: true }) as string;
  // Highlight remaining [placeholders] (but not markdown links, which are already converted)
  return html.replace(/\[([^\]<>]{2,400})\]/g, '<mark class="ph">[$1]</mark>');
}

# Legal readiness checklist (Germany / EU)

> ⚠ **This is not legal advice and does not certify compliance.** It is a research-based checklist to prepare a conversation with a qualified German professional (Rechtsanwältin/Rechtsanwalt for IT/competition law, Steuerberatung, or the IHK Berlin advisory service). **No legal text on this site may go live, and the shop must not accept orders, until a professional has reviewed it.**
>
> Research date: **10–11 December 2026**. Sources are official government sites (gesetze-im-internet.de, Umweltbundesamt, Zentrale Stelle Verpackungsregister) and Chambers of Commerce (IHK). Laws change — re-check before launch.

Status legend: ✅ implemented in the website · 🟡 template/placeholder prepared · 🔴 owner action needed · ❓ open question for the professional

---

## 1. Impressum (provider identification) — § 5 DDG

**Requirement.** Commercial online services must keep name and address (for legal entities: legal form and representatives), fast electronic contact incl. e-mail, register entry, VAT ID/economic ID (where available) "easily recognisable, directly accessible and permanently available". Source: [§ 5 DDG, gesetze-im-internet.de](https://www.gesetze-im-internet.de/ddg/__5.html) (accessed 10 Dec 2026); IHK guidance e.g. [IHK Köln – Impressum](https://www.ihk.de/koeln/hauptnavigation/recht-steuern/impressum-pflichtangaben-auf-websites-5271690).

| | Item |
|---|---|
| ✅ | Impressum page linked from every page footer (`/de/impressum`) |
| 🟡 | Template in `content/legal/impressum.de.md`, values pulled from `src/config/site.ts` |
| 🔴 | Owner provides: full legal name, ladungsfähige Anschrift (no P.O. box), e-mail, phone (recommended) |
| 🔴 | Decide with tax advisor: VAT ID vs. Kleinunternehmer (§ 19 UStG) → set `vatMode` |
| ❓ | Is the Journal "journalistisch-redaktionell" (→ responsible person under § 18 Abs. 2 MStV)? |
| ❓ | § 36 VSBG consumer dispute statement — exemption for ≤10 employees? Confirm ODR-link removal (EU platform discontinued 2025). |
| ❓ | Privacy concern: if the founder works from home, a home address becomes public. Options (e.g. a business address/co-working address that is "ladungsfähig") to discuss with the professional. |

## 2. Privacy policy — GDPR + TDDDG

| | Item |
|---|---|
| ✅ | No tracking before consent. Only strictly necessary localStorage (basket, consent choice) — § 25 Abs. 2 Nr. 2 TDDDG. Source: [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html) (accessed 10 Dec 2026) |
| ✅ | Consent banner with **equal-weight** "Necessary only" / "Allow statistics" buttons, re-openable via footer "Cookie settings"; GA4 loaded only after opt-in, Google Signals/ad features disabled |
| ✅ | No Instagram/YouTube/Google Maps embeds (links only) → no third-party data flow without a click |
| ✅ | Google Fonts are self-hosted via `next/font` (no request to Google at runtime) |
| ✅ | Forms: data minimisation, honeypot instead of reCAPTCHA, in-memory rate limiting only |
| 🟡 | Template `content/legal/datenschutz.de.md` covering hosting, forms, newsletter (DOI), GA4, checkout, withdrawal function, rights, Berlin supervisory authority |
| 🔴 | Fill in actual processors (hosting, Resend, newsletter tool, Shopify), sign **data processing agreements (AVV)**, state transfer mechanisms (EU-US DPF / SCC) and retention periods |
| ❓ | Retention period for enquiry e-mails and reference images |

## 3. Consumer information & prices — BGB/EGBGB, PAngV

| | Item |
|---|---|
| ✅ | Prices shown with a VAT note slot and "zzgl. Versand" + link to shipping page on every product with a price |
| ✅ | Product pages show key characteristics (format, dimensions, pages, paper, binding, cover, production time) — unknown values show "Angabe folgt" instead of guesses |
| 🔴 | Final VAT wording ("inkl. MwSt." or § 19 UStG note) once tax status is clear |
| 🔴 | Shipping countries, costs, delivery times → `content/legal/shipping.de.md` |
| 🔴 | Before checkout goes live: AGB (outline in `content/legal/agb.de.md`), order button wording ("zahlungspflichtig bestellen") — handled in Shopify checkout; verify |

## 4. Right of withdrawal + electronic withdrawal button (from 19 June 2026)

**Requirement.** New § 356a BGB (implementing Directive (EU) 2023/2673): for distance contracts concluded via an online interface, traders must provide a clearly labelled, permanently available withdrawal function ("Vertrag widerrufen" or equivalent), no login required, asking only for name, contract identification and the channel for the confirmation; a second step "Widerruf bestätigen"; then a confirmation of receipt with content, date and time on a durable medium. Model withdrawal instructions must mention the function. If missing, the withdrawal period can extend to 12 months and 14 days. Sources: [IHK Braunschweig – Widerrufs-Button verpflichtend seit Juni 2026](https://www.ihk.de/braunschweig/beratung-und-service/rechtsthemen/wirtschaftsrecht-von-a-bis-z/internet-und-recht2/widerrufs-button-verpflichtend-seit-juni-2026-7103310) (accessed 10 Dec 2026); [IHK Osnabrück – Widerrufsbutton seit 19.06.2026 Pflicht](https://www.ihk.de/osnabrueck/recht-und-fair-play/recht/internetrecht/widerrufsbutton-ab-juni-2026-6975440).

| | Item |
|---|---|
| ✅ | `/de/vertrag-widerrufen`: two-step flow ("Vertrag widerrufen" → form with name / contract / e-mail only → "Widerruf bestätigen"), no account, linked in every footer |
| ✅ | API sends confirmation with content, date and time (Europe/Berlin) to the customer and a copy to the owner — **active only in live commerce mode with e-mail configured**; disabled with a clear note in demo mode |
| 🟡 | Withdrawal instructions + model form drafted (`widerrufsbelehrung.de.md`) incl. sentence about the online function |
| ✅ | Custom-order flow states up front that the withdrawal right may be excluded for goods made to customer specification (§ 312g Abs. 2 Nr. 1 BGB) |
| ❓ | Does Shopify's hosted checkout/customer account provide its own compliant button? Avoid two conflicting flows. |
| ❓ | Exact list of products that fall under the § 312g exclusion (personalised vs. merely "chosen from options") |
| ❓ | The official model uses "Sie" — is "du" acceptable in the Widerrufsbelehrung? |

## 5. Accessibility — BFSG (since 28 June 2025)

**Requirement.** E-commerce services to consumers are covered; **micro-enterprises providing services** (<10 employees and ≤ €2 m turnover or balance sheet) are exempt. Source: [IHK Gera – Welche Unternehmen fallen unter das BFSG?](https://www.ihk.de/gera/recht-und-steuern/barrierefreiheitsstaerkungsgesetz/welche-unternehmen-fallen-unter-das-bfsg--6484762) (accessed 10 Dec 2026).

| | Item |
|---|---|
| ✅ | Built to WCAG 2.2 AA regardless: automated axe test = 0 violations on 70 pages; keyboard, skip link, focus styles, labelled forms with error summary, reduced motion |
| ✅ | Accessibility statement page with feedback contact |
| ❓ | Confirm micro-enterprise exemption applies (likely), document the assessment |

## 6. Environmental / green claims — UWG (from 27 September 2026)

**Requirement.** Directive (EU) 2024/825 (EmpCo) transposed by the Third UWG Amendment; applies from 27 Sep 2026. Generic environmental claims ("umweltfreundlich", "nachhaltig", "eco") are banned unless specific and substantiated; self-made sustainability labels banned; claims about the whole product when only a part qualifies banned. Sources: [Umweltbundesamt – Stärkerer Schutz vor Greenwashing](https://www.umweltbundesamt.de/themen/staerkerer-schutz-vor-greenwashing-in-deutsches) (page dated 25 Sep 2026, accessed 10 Dec 2026); [IHK – Strengere Regeln für Umweltaussagen ab 27. September](https://www.ihk.de/hagen/recht/rechtsthemen/wettbewerbsrecht/green-claims-werbung-mit-umweltaussagen-wird-staerker-reguliert-6072046).

| | Item |
|---|---|
| ✅ | No environmental claims anywhere on the site. "Materials" page states the principle and contains only placeholders |
| ✅ | "Less waste" section is hidden behind `wasteConfirmed: false` until the founder confirms the practice |
| 🔴 | For every future claim (e.g. "FSC® paper", "recycled board"): keep evidence (supplier certificate, licence code), state it specifically |

## 7. Packaging — VerpackG/VerpackDG + PPWR (from 12 August 2026)

**Requirement.** Anyone placing packaged goods (including **shipping packaging** filled by the seller) on the German market must register in **LUCID** before selling and participate in a dual system for packaging that ends up with private consumers; the EU Packaging Regulation (PPWR) applies from 12 Aug 2026 with new roles (Erzeuger/Hersteller). No de-minimis exemption was found in the sources. Sources: [Zentrale Stelle Verpackungsregister – PPWR und VerpackDG](https://www.verpackungsregister.org/erste-schritte/ueberblick) (accessed 10 Dec 2026); [IHK Regensburg – Pflichten des Handels zur Umsetzung der PPWR](https://www.ihk.de/regensburg/fachthemen/energie-und-umwelt/nachrichten-energie/pflichten-des-handels-zur-umsetzung-der-ppwr-7046860) (updated 22 Jun 2026).

| | Item |
|---|---|
| 🔴 | Register in LUCID (free) **before the first shipped online order**; LUCID number is personal to the producer |
| 🔴 | Contract a dual system (System­beteiligung) for shipping boxes, paper fill, tape etc.; report quantities |
| ❓ | Does market-stall paper-bag use also count? (Usually yes for service packaging – check pre-licensed bags.) |
| ❓ | PPWR conformity documentation duties for a very small seller using bought-in packaging |

## 8. Product safety — GPSR (since 13 December 2024)

**Requirement.** Regulation (EU) 2023/988 applies to consumer products incl. notebooks. Online listings must show manufacturer name/trade name, postal and electronic address, product identification (image, type) and any warnings. Manufacturers must do a risk assessment, keep technical documentation 10 years, label products with identification and contact details. Source: [IHK Berlin – GPSR](https://www.ihk.de/berlin/service-und-beratung/innovation/product-compliance/gpsr-6376206) (accessed 10 Dec 2026).

| | Item |
|---|---|
| 🟡 | Footer + Impressum provide manufacturer contact once filled in; product pages show image and type |
| 🔴 | Add a short manufacturer line on product pages once legal identity is final (field ready to add) |
| 🔴 | Simple written risk assessment per product type (paper, adhesives, thread; small parts for children?) |
| 🔴 | Label each book (e.g. small printed/linocut label or sticker) with name + address + product/batch id |

## 9. Other

| | Item |
|---|---|
| 🔴 | Gewerbeanmeldung (Berlin Bezirksamt) and Finanzamt questionnaire (Fragebogen zur steuerlichen Erfassung) if not yet done |
| 🔴 | Newsletter: choose provider with DOI + AVV; only then enable sign-up (currently demo) |
| ❓ | Use of the word "Komorebi" as a brand: trademark search (DPMA/EUIPO) recommended before investing in branding |
| ❓ | Image rights: get written OK from anyone recognisable in photos (e.g. market visitors) |

---

## Owner action summary (in order)

1. Business registration + tax status (Kleinunternehmer?) → `src/config/site.ts`
2. Legal identity for Impressum (and decision on address privacy)
3. Shipping countries/costs/times; return-cost decision
4. LUCID registration + dual system before first shipment
5. Choose checkout (Shopify recommended) and e-mail provider; sign AVVs
6. Professional review of Impressum, Datenschutz, Widerrufsbelehrung, AGB, withdrawal flow
7. Only then: `NEXT_PUBLIC_COMMERCE_MODE=shopify`, `NEXT_PUBLIC_ALLOW_INDEXING=true`

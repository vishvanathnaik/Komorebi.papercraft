/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BUSINESS SETTINGS — edit this file to update the founder's details.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Anything set to `null` is shown on the website as a clearly marked
 *  placeholder ("[Angabe folgt]"). NEVER fill these with guesses: every value
 *  here is a legal or business fact that must come from the owner.
 *  See docs/LEGAL_READINESS_CHECKLIST.md and docs/LAUNCH_CHECKLIST.md.
 */

export type VatMode = "unset" | "standard" | "kleinunternehmer";

export const business = {
  brandName: "Komorebi Papercraft",
  instagramHandle: "komorebi.papercraft",
  instagramUrl: "https://www.instagram.com/komorebi.papercraft/",
  /** Public business e-mail (confirmed by Vizz, 11 Dec 2026). Enquiries go here. */
  contactEmail: "komorebi.papercraft@gmail.com",
  city: "Berlin",
  country: "DE",

  /** Legal identity — required for Impressum (§ 5 DDG). Owner must provide. */
  legal: {
    ownerFullName: null as string | null,        // e.g. full legal name of the sole trader
    legalForm: null as string | null,            // e.g. "Einzelunternehmen" — confirm with Steuerberater
    streetAddress: null as string | null,        // ladungsfähige Anschrift (no P.O. box)
    postalCode: null as string | null,
    email: "komorebi.papercraft@gmail.com" as string | null,
    phone: null as string | null,                // optional, but fast contact must be possible
    vatId: null as string | null,                // USt-IdNr., only if one exists
    tradeRegister: null as string | null,        // only if registered
    responsibleForContent: null as string | null // § 18 Abs. 2 MStV, if journalistic-editorial content
  },

  /**
   * VAT display mode for prices (PAngV). "unset" shows a placeholder note.
   *  - "standard":        prices shown "inkl. MwSt."
   *  - "kleinunternehmer": prices shown with note on § 19 UStG
   * Decide with a tax advisor.
   */
  vatMode: "unset" as VatMode,

  /** Founder details for Our Story — supplied by founder */
  founder: {
    displayName: null as string | null,
    portraitAvailable: false,
  },
} as const;

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  commerceMode: (process.env.NEXT_PUBLIC_COMMERCE_MODE === "shopify" ? "shopify" : "demo") as
    | "demo"
    | "shopify",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
};

export const isDemo = site.commerceMode === "demo";

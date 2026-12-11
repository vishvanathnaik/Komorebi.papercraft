import { z } from "zod";

export const BOOK_TYPES = ["notebook", "journal", "sketchbook", "guestbook", "album", "other"] as const;
export const PAPER_TYPES = ["plain", "lined", "dot", "grid", "mixed", "drawing", "unsure"] as const;
export const BUDGETS = ["unsure", "b1", "b2", "b3", "b4"] as const;

const trimmed = (max: number) => z.string().trim().max(max);

export const enquirySchema = z.object({
  kind: z.enum(["custom_order", "cart_enquiry"]).default("custom_order"),
  locale: z.enum(["de", "en"]),
  bookType: z.enum(BOOK_TYPES),
  intendedUse: trimmed(1000).min(3),
  size: trimmed(200).optional().default(""),
  pages: trimmed(50).optional().default(""),
  paper: z.enum(PAPER_TYPES).optional().default("unsure"),
  cover: trimmed(500).optional().default(""),
  personalisation: trimmed(500).optional().default(""),
  quantity: z.coerce.number().int().min(1).max(500),
  deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")).default(""),
  budget: z.enum(BUDGETS).optional().default("unsure"),
  message: trimmed(3000).optional().default(""),
  name: trimmed(120).min(2),
  email: z.string().trim().email().max(200),
  phone: trimmed(40).optional().default(""),
  contactPref: z.enum(["email", "phone"]).default("email"),
  privacy: z.literal("on"),
  product: trimmed(120).optional().default(""),
  cartSummary: trimmed(3000).optional().default(""),
  source: z.string().trim().max(80).regex(/^[a-z0-9-_]*$/i).optional().default(""),
  website: z.string().max(0).optional().default(""), // honeypot must stay empty
});

export type Enquiry = z.infer<typeof enquirySchema>;

export const MAX_FILES = 3;
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Plain-text e-mail designed to be skimmed quickly by the founder. */
export function formatEnquiryEmail(e: Enquiry, ref: string, files: string[]) {
  const line = (k: string, v: string | number) => `${k.padEnd(18)} ${v || "–"}`;
  return [
    `NEUE ANFRAGE ${ref}  (${e.kind === "cart_enquiry" ? "Warenkorb-Anfrage" : "Maßanfertigung"})`,
    `Eingegangen: ${new Date().toLocaleString("de-DE", { timeZone: "Europe/Berlin" })}`,
    "",
    "── KONTAKT ──────────────────────────",
    line("Name", e.name),
    line("E-Mail", e.email),
    line("Telefon", e.phone),
    line("Bevorzugt", e.contactPref === "phone" ? "Telefon" : "E-Mail"),
    line("Sprache", e.locale.toUpperCase()),
    "",
    "── PROJEKT ──────────────────────────",
    line("Buchart", e.bookType),
    line("Wofür", e.intendedUse),
    line("Stückzahl", e.quantity),
    line("Wunschtermin", e.deadline),
    line("Budget", e.budget),
    "",
    "── AUSSTATTUNG ──────────────────────",
    line("Format", e.size),
    line("Seiten", e.pages),
    line("Papier", e.paper),
    line("Einband", e.cover),
    line("Personalisierung", e.personalisation),
    "",
    e.product ? line("Bezug auf Produkt", e.product) : "",
    e.cartSummary ? `── WARENKORB ──\n${e.cartSummary}\n` : "",
    "── NACHRICHT ────────────────────────",
    e.message || "–",
    "",
    files.length ? `Referenzbilder: ${files.join(", ")} (im Anhang)` : "",
    e.source ? `Quelle/Markt: ${e.source}` : "",
    "",
    "Antworten: einfach auf diese E-Mail antworten (Reply-To ist die Kundin/der Kunde).",
  ]
    .filter((x) => x !== "")
    .join("\n");
}

/** Short human-friendly reference, generated in the browser (e.g. "KP-7H3QXN"). */
export function makeClientReference(prefix = "KP") {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return `${prefix}-${out}`;
}

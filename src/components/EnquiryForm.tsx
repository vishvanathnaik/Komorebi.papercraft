"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { dictionaries } from "@/i18n";
import { formatPrice, href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { useCart } from "@/lib/commerce/cart";
import { track } from "@/lib/analytics";
import { BOOK_TYPES, PAPER_TYPES, BUDGETS, enquirySchema, formatEnquiryEmail, makeClientReference } from "@/lib/forms/enquiry";
import { deliver } from "@/lib/forms/deliver";
import { business } from "@/config/site";

type Errors = Partial<Record<string, string>>;

export function EnquiryForm({ locale, productName }: { locale: Locale; productName?: string }) {
  const t = dictionaries[locale];
  const f = t.custom.fields;
  const sp = useSearchParams();
  const fromCart = sp.get("from") === "cart";
  const source = (sp.get("ref") || sp.get("utm_campaign") || "").replace(/[^a-z0-9-_]/gi, "").slice(0, 80);
  const productSlug = sp.get("product") || "";
  const { lines, subtotalCents } = useCart();
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [result, setResult] = useState<{ reference: string; mailto?: string } | null>(null);

  const cartSummary = useMemo(
    () =>
      fromCart && lines.length
        ? lines.map((l) => `${l.quantity} × ${l.name.de} (${l.variantLabel.de}) – ${formatPrice(l.priceCents * l.quantity, "de")}`).join("\n") +
          `\nZwischensumme: ${formatPrice(subtotalCents, "de")}`
        : "",
    [fromCart, lines, subtotalCents],
  );

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const req = (k: string) => { if (!String(fd.get(k) || "").trim()) e[k] = t.custom.errors.required; };
    ["bookType", "intendedUse", "name"].forEach(req);
    const email = String(fd.get("email") || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = t.custom.errors.email;
    const q = Number(fd.get("quantity"));
    if (!Number.isInteger(q) || q < 1 || q > 500) e.quantity = t.custom.errors.quantity;
    if (!fd.get("privacy")) e.privacy = t.custom.errors.privacy;
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    try {
      const data: Record<string, string> = {};
      fd.forEach((v, k) => { if (typeof v === "string") data[k] = v; });
      const parsed = enquirySchema.safeParse(data);
      if (!parsed.success) {
        setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), t.custom.errors.required])));
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      const reference = makeClientReference();
      const text = formatEnquiryEmail(parsed.data, reference, []);
      const out = await deliver({
        subject: `Anfrage ${reference}: ${parsed.data.bookType} – ${parsed.data.name}`,
        text,
        name: parsed.data.name,
        email: parsed.data.email,
      });
      track({ name: "generate_lead", params: { form: fromCart ? "cart_enquiry" : "custom_order", source: source || undefined } });
      if (out.mode === "mailto") window.location.href = out.href;
      setResult({ reference, mailto: out.mode === "mailto" ? out.href : undefined });
      setStatus("idle");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  if (result) {
    return (
      <div role="status" className="border border-kraft bg-washi-deep/50 p-6 md:p-10">
        <h2 className="font-serif text-3xl">{result.mailto ? t.custom.mailtoTitle : t.custom.successTitle}</h2>
        {result.mailto ? (
          <>
            <p className="mt-3 text-sumi-soft">{t.custom.mailtoBody} <a className="underline" href={`mailto:${business.contactEmail}`}>{business.contactEmail}</a>.</p>
            <a href={result.mailto} className="btn btn-primary mt-6">{t.custom.mailtoButton}</a>
          </>
        ) : (
          <p className="mt-3 text-sumi-soft">{t.custom.successBody} <strong className="text-sumi">{result.reference}</strong></p>
        )}
        <div><Link href={href(locale, routes.shop)} className="btn btn-outline mt-8">{t.cart.continue}</Link></div>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <p id={`err-${k}`} className="field-error">{errors[k]}</p> : null);
  const aria = (k: string, hint?: boolean) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": [errors[k] ? `err-${k}` : "", hint ? `hint-${k}` : ""].filter(Boolean).join(" ") || undefined,
  });
  const reqMark = <span aria-hidden="true" className="text-thread"> *</span>;
  const opt = <span className="font-normal text-sumi-soft"> ({t.common.optional})</span>;
  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-12">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="kind" value={fromCart ? "cart_enquiry" : "custom_order"} />
      <input type="hidden" name="product" value={productName || productSlug} />
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="cartSummary" value={cartSummary} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div ref={summaryRef} tabIndex={-1} className="outline-none">
        {errorCount ? (
          <div role="alert" className="border-l-2 border-thread bg-[#f8e6df] px-4 py-3">
            <p className="font-medium">{t.custom.errors.summary}</p>
            <ul className="mt-1 list-disc pl-5 text-sm">
              {Object.keys(errors).map((k) => <li key={k}><a href={`#fld-${k}`} className="underline">{(f as Record<string, string>)[k] ?? k}</a></li>)}
            </ul>
          </div>
        ) : null}
      </div>

      {cartSummary ? (
        <div className="border border-kraft p-4 text-sm">
          <p className="font-medium">{t.checkout.summary}</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans">{cartSummary}</pre>
        </div>
      ) : null}
      {productName ? <p className="border-l-2 border-light pl-4">{t.product.enquire}: <strong>{productName}</strong></p> : null}

      <fieldset className="space-y-6">
        <legend className="mb-2 font-serif text-2xl">1 · {t.custom.sections.project}</legend>
        <div id="fld-bookType">
          <p className="field-label" id="lbl-bookType">{f.bookType}{reqMark}</p>
          <div role="radiogroup" aria-labelledby="lbl-bookType" {...aria("bookType")} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {BOOK_TYPES.map((b) => (
              <label key={b} className="flex min-h-12 cursor-pointer items-center gap-3 border border-kraft px-4 has-[:checked]:border-sumi has-[:checked]:bg-washi-deep">
                <input type="radio" name="bookType" value={b} className="h-4 w-4 accent-moss" />
                {t.custom.options.bookType[b]}
              </label>
            ))}
          </div>
          {err("bookType")}
        </div>
        <div>
          <label htmlFor="fld-intendedUse" className="field-label">{f.intendedUse}{reqMark}</label>
          <textarea id="fld-intendedUse" name="intendedUse" rows={3} className="field" {...aria("intendedUse", true)} />
          <p id="hint-intendedUse" className="field-hint">{f.intendedUseHint}</p>
          {err("intendedUse")}
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <label htmlFor="fld-quantity" className="field-label">{f.quantity}{reqMark}</label>
            <input id="fld-quantity" name="quantity" type="number" min={1} max={500} defaultValue={1} inputMode="numeric" className="field" {...aria("quantity")} />
            {err("quantity")}
          </div>
          <div>
            <label htmlFor="fld-deadline" className="field-label">{f.deadline}{opt}</label>
            <input id="fld-deadline" name="deadline" type="date" className="field" {...aria("deadline", true)} />
            <p id="hint-deadline" className="field-hint">{f.deadlineHint}</p>
          </div>
          <div>
            <label htmlFor="fld-budget" className="field-label">{f.budget}{opt}</label>
            <select id="fld-budget" name="budget" className="field" defaultValue="unsure">
              {BUDGETS.map((b) => <option key={b} value={b}>{t.custom.options.budget[b]}</option>)}
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="mb-2 font-serif text-2xl">2 · {t.custom.sections.details}</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="fld-size" className="field-label">{f.size}{opt}</label>
            <input id="fld-size" name="size" className="field" {...aria("size", true)} />
            <p id="hint-size" className="field-hint">{f.sizeHint}</p>
          </div>
          <div>
            <label htmlFor="fld-pages" className="field-label">{f.pages}{opt}</label>
            <input id="fld-pages" name="pages" className="field" inputMode="numeric" />
          </div>
        </div>
        <div>
          <label htmlFor="fld-paper" className="field-label">{f.paper}{opt}</label>
          <select id="fld-paper" name="paper" className="field sm:w-72" defaultValue="unsure">
            {PAPER_TYPES.map((p) => <option key={p} value={p}>{t.custom.options.paper[p]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="fld-cover" className="field-label">{f.cover}{opt}</label>
          <input id="fld-cover" name="cover" className="field" {...aria("cover", true)} />
          <p id="hint-cover" className="field-hint">{f.coverHint}</p>
        </div>
        <div>
          <label htmlFor="fld-personalisation" className="field-label">{f.personalisation}{opt}</label>
          <input id="fld-personalisation" name="personalisation" className="field" {...aria("personalisation", true)} />
          <p id="hint-personalisation" className="field-hint">{f.personalisationHint}</p>
        </div>
        <p className="field-hint">{t.custom.referencesNote}</p>
        <div>
          <label htmlFor="fld-message" className="field-label">{f.message}{opt}</label>
          <textarea id="fld-message" name="message" rows={4} className="field" />
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="mb-2 font-serif text-2xl">3 · {t.custom.sections.contact}</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="fld-name" className="field-label">{f.name}{reqMark}</label>
            <input id="fld-name" name="name" autoComplete="name" className="field" {...aria("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="fld-email" className="field-label">{f.email}{reqMark}</label>
            <input id="fld-email" name="email" type="email" autoComplete="email" className="field" {...aria("email")} />
            {err("email")}
          </div>
          <div>
            <label htmlFor="fld-phone" className="field-label">{f.phone}{opt}</label>
            <input id="fld-phone" name="phone" type="tel" autoComplete="tel" className="field" />
          </div>
          <fieldset>
            <legend className="field-label">{f.contactPref}</legend>
            <div className="flex gap-6">
              {(["email", "phone"] as const).map((c) => (
                <label key={c} className="flex min-h-11 items-center gap-2">
                  <input type="radio" name="contactPref" value={c} defaultChecked={c === "email"} className="h-4 w-4 accent-moss" />
                  {t.custom.options.contactPref[c]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div id="fld-privacy">
          <label className="flex gap-3">
            <input type="checkbox" name="privacy" className="mt-1 h-4 w-4 shrink-0 accent-moss" {...aria("privacy")} />
            <span className="text-sm">
              {f.privacy}{reqMark}{" "}
              <Link href={href(locale, routes.privacy)} className="underline">{t.footer.privacy}</Link>
            </span>
          </label>
          {err("privacy")}
        </div>
      </fieldset>

      <p className="text-sm text-sumi-soft">{t.custom.noteWithdrawal}</p>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary min-w-56" disabled={status === "sending"}>
          {status === "sending" ? t.common.sending : t.custom.submit}
        </button>
        <span className="text-sm text-sumi-soft"><span aria-hidden="true" className="text-thread">*</span> {t.common.required}</span>
      </div>
      {status === "error" ? <p role="alert" className="field-error">{t.custom.sendError} <a className="underline" href={`mailto:${business.contactEmail}`}>{business.contactEmail}</a>.</p> : null}
    </form>
  );
}

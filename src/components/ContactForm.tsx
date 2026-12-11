"use client";
import Link from "next/link";
import { useState } from "react";
import { dictionaries } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { track } from "@/lib/analytics";
import { deliver } from "@/lib/forms/deliver";
import { business } from "@/config/site";

export function ContactForm({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const f = t.contact.form;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [done, setDone] = useState<{ mailto?: string } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if ((v.name || "").trim().length < 2) errs.name = t.custom.errors.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email || "")) errs.email = t.custom.errors.email;
    if ((v.message || "").trim().length < 5) errs.message = t.custom.errors.required;
    if (!v.privacy) errs.privacy = t.custom.errors.privacy;
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      if (v.website) return; // honeypot
      const text = [`KONTAKT über die Website (${locale.toUpperCase()})`, "", `Name:   ${v.name}`, `E-Mail: ${v.email}`, v.topic ? `Thema:  ${v.topic}` : "", "", v.message].filter((x) => x !== "").join("\n");
      const out = await deliver({ subject: `Kontakt: ${v.topic || "Nachricht"} – ${v.name}`, text, name: v.name, email: v.email });
      track({ name: "generate_lead", params: { form: "contact" } });
      if (out.mode === "mailto") window.location.href = out.href;
      setDone({ mailto: out.mode === "mailto" ? out.href : undefined });
    } catch {
      setStatus("error");
    }
  }

  if (done) {
    return (
      <div role="status" className="border border-kraft p-6">
        <p className="font-serif text-2xl">{done.mailto ? t.custom.mailtoTitle : f.success}</p>
        {done.mailto ? (
          <>
            <p className="mt-3 text-sumi-soft">{t.custom.mailtoBody} <a className="underline" href={`mailto:${business.contactEmail}`}>{business.contactEmail}</a>.</p>
            <a href={done.mailto} className="btn btn-primary mt-5">{t.custom.mailtoButton}</a>
          </>
        ) : null}
      </div>
    );
  }
  const a = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `ce-${k}` : undefined });
  const err = (k: string) => (errors[k] ? <p id={`ce-${k}`} className="field-error">{errors[k]}</p> : null);
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="c-name" className="field-label">{f.name} *</label><input id="c-name" name="name" autoComplete="name" className="field" {...a("name")} />{err("name")}</div>
        <div><label htmlFor="c-email" className="field-label">{f.email} *</label><input id="c-email" name="email" type="email" autoComplete="email" className="field" {...a("email")} />{err("email")}</div>
      </div>
      <div>
        <label htmlFor="c-topic" className="field-label">{f.topic}</label>
        <select id="c-topic" name="topic" className="field" defaultValue="product">
          {(Object.keys(f.topics) as (keyof typeof f.topics)[]).map((k) => <option key={k} value={k}>{f.topics[k]}</option>)}
        </select>
      </div>
      <div><label htmlFor="c-message" className="field-label">{f.message} *</label><textarea id="c-message" name="message" rows={6} className="field" {...a("message")} />{err("message")}</div>
      <div>
        <label className="flex gap-3 text-sm">
          <input id="c-privacy" type="checkbox" name="privacy" className="mt-1 h-4 w-4 shrink-0 accent-moss" {...a("privacy")} />
          <span>{t.custom.fields.privacy} <Link className="underline" href={href(locale, routes.privacy)}>{t.footer.privacy}</Link> *</span>
        </label>
        {err("privacy")}
      </div>
      <button className="btn btn-primary" disabled={status === "sending"}>{status === "sending" ? t.common.sending : f.submit}</button>
      {status === "error" ? <p role="alert" className="field-error">{t.custom.sendError} <a className="underline" href={`mailto:${business.contactEmail}`}>{business.contactEmail}</a>.</p> : null}
    </form>
  );
}

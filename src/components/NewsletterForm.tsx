"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { dictionaries } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { track } from "@/lib/analytics";

export function NewsletterForm({ locale, location = "home", tone = "light" }: { locale: Locale; location?: string; tone?: "light" | "dark" }) {
  const t = dictionaries[locale];
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError(t.custom.errors.email);
    if (!fd.get("consent")) return setError(t.custom.errors.privacy);
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, consent: true, locale, website: fd.get("website") }) });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error();
      setStatus("done");
      setMessage(json.demo ? t.newsletter.demoSuccess : t.newsletter.success);
      track({ name: "newsletter_signup", params: { location } });
    } catch {
      setStatus("error");
      setMessage(t.common.genericError);
    }
  }

  const dark = tone === "dark";
  if (status === "done") return <p role="status" className="max-w-md">{message}</p>;
  return (
    <form onSubmit={onSubmit} noValidate className="max-w-md">
      <label htmlFor={`${id}-email`} className="field-label">{t.newsletter.label}</label>
      <div className="flex gap-2">
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder={t.newsletter.placeholder}
          aria-invalid={error === t.custom.errors.email || undefined} aria-describedby={error ? `${id}-err` : undefined} className="field flex-1" />
        <button type="submit" className={`btn ${dark ? "bg-washi text-sumi hover:bg-light-soft" : "btn-primary"}`} disabled={status === "sending"}>
          {status === "sending" ? t.common.sending : t.newsletter.submit}
        </button>
      </div>
      {/* Honeypot field for bots — hidden from people and assistive tech */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className={`mt-3 flex gap-2 text-sm ${dark ? "text-washi/85" : "text-sumi-soft"}`}>
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 accent-moss" required />
        <span>
          {t.newsletter.consent}{" "}
          <Link href={href(locale, routes.privacy)} className="underline">{t.newsletter.privacyLink}</Link>.
        </span>
      </label>
      {error ? <p id={`${id}-err`} role="alert" className={`mt-2 text-sm ${dark ? "text-light-soft" : "field-error"}`}>{error}</p> : null}
      {status === "error" ? <p role="alert" className="mt-2 text-sm">{message}</p> : null}
    </form>
  );
}

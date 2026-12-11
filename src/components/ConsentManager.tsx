"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_KEY, readConsent, type ConsentState } from "@/lib/analytics";

const OPEN_EVENT = "kp:open-consent";

/** Loads Google Analytics 4 only after explicit opt-in (§ 25 TDDDG / GDPR). */
function loadGa(id: string) {
  if (document.getElementById("ga4-src")) return;
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.id = "ga4-src";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function removeGaCookies() {
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname}`;
      document.cookie = `${name}=; Max-Age=0; path=/`;
    }
  });
}

export function ConsentManager({
  gaId,
  privacyHref,
  t,
}: {
  gaId: string;
  privacyHref: string;
  t: { title: string; body: string; accept: string; reject: string; more: string; analyticsDisabled: string };
}) {
  const [state, setState] = useState<ConsentState | "unknown">("unknown");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const c = readConsent();
    setState(c);
    if (gaId && c === null) setOpen(true);
    if (gaId && c === "granted") loadGa(gaId);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, [gaId]);

  const decide = (v: "granted" | "denied") => {
    try { localStorage.setItem(CONSENT_KEY, v); } catch { /* ignore */ }
    setState(v);
    setOpen(false);
    if (v === "granted" && gaId) loadGa(gaId);
    if (v === "denied") {
      if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
      removeGaCookies();
    }
  };

  if (!open) return null;
  return (
    <section
      data-consent
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl border border-kraft bg-washi p-5 shadow-[0_10px_40px_-10px_rgb(35_33_29/0.35)] md:inset-x-auto md:right-6 md:bottom-6"
    >
      <h2 id="consent-title" className="font-serif text-xl">{t.title}</h2>
      <p className="mt-2 text-sm text-sumi-soft">{t.body}</p>
      {!gaId ? <p className="mt-2 text-xs text-sumi-soft">{t.analyticsDisabled}</p> : null}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {/* Equal visual weight for both choices — no dark patterns */}
        <button type="button" className="btn btn-outline" onClick={() => decide("denied")}>{t.reject}</button>
        <button type="button" className="btn btn-outline" onClick={() => decide("granted")}>{t.accept}</button>
        <Link href={privacyHref} className="text-sm link-quiet">{t.more}</Link>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="link-quiet text-left" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  );
}

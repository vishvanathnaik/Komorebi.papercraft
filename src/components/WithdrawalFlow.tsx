"use client";
import { useState } from "react";
import { dictionaries } from "@/i18n";
import type { Locale } from "@/lib/i18n";

/**
 * Electronic withdrawal function (§ 356a BGB, from 19 June 2026):
 * step 1 "Vertrag widerrufen" → form asking ONLY for name, contract identification and
 * e-mail for the confirmation (no reasons) → step 2 "Widerruf bestätigen".
 */
export function WithdrawalFlow({ locale, disabled }: { locale: Locale; disabled: boolean }) {
  const t = dictionaries[locale].withdraw;
  const [step, setStep] = useState<"start" | "form" | "done" | "error">("start");
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const errs = { name: !v.name?.trim(), orderRef: !v.orderRef?.trim(), email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email || "") };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    try {
      const res = await fetch("/api/withdrawal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, locale }) });
      setStep(res.ok ? "done" : "error");
    } catch {
      setStep("error");
    }
  }

  if (step === "start")
    return (
      <button type="button" className="btn btn-primary text-lg" disabled={disabled} aria-disabled={disabled} onClick={() => setStep("form")}>
        {t.start}
      </button>
    );
  if (step === "done") return <p role="status" className="border border-kraft p-5">{t.success}</p>;
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {(["name", "orderRef", "email"] as const).map((k) => (
        <div key={k}>
          <label htmlFor={`w-${k}`} className="field-label">{t[k]} *</label>
          {k === "orderRef" ? (
            <textarea id={`w-${k}`} name={k} rows={3} className="field" aria-invalid={errors[k] || undefined} aria-describedby="w-hint" />
          ) : (
            <input id={`w-${k}`} name={k} type={k === "email" ? "email" : "text"} autoComplete={k === "email" ? "email" : "name"} className="field" aria-invalid={errors[k] || undefined} />
          )}
          {k === "orderRef" ? <p id="w-hint" className="field-hint">{t.orderRefHint}</p> : null}
        </div>
      ))}
      <button type="submit" className="btn btn-primary">{t.confirm}</button>
      {step === "error" ? <p role="alert" className="field-error">{dictionaries[locale].common.genericError}</p> : null}
    </form>
  );
}

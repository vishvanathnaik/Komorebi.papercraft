import { NextResponse } from "next/server";
import { z } from "zod";
import { emailConfigured, makeReference, sendEmail } from "@/lib/email";
import { rateLimit } from "@/lib/forms/rate-limit";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  orderRef: z.string().trim().min(2).max(1000),
  email: z.string().trim().email().max(200),
  locale: z.enum(["de", "en"]),
});

/** Receives a withdrawal declaration and sends a confirmation of receipt with content, date and time. */
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_COMMERCE_MODE !== "shopify") {
    return NextResponse.json({ ok: false, error: "not_active_in_demo" }, { status: 503 });
  }
  if (!rateLimit(request, "withdrawal", 5)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  if (!emailConfigured()) return NextResponse.json({ ok: false, error: "email_not_configured" }, { status: 503 });
  const d = parsed.data;
  const ref = makeReference("WR");
  const when = new Date().toLocaleString("de-DE", { timeZone: "Europe/Berlin", dateStyle: "full", timeStyle: "long" });
  const body = `Eingangsbestätigung Widerruf ${ref}\n\nEingegangen am: ${when}\nName: ${d.name}\nVertrag: ${d.orderRef}\nE-Mail: ${d.email}\n\nDiese Bestätigung belegt den Eingang Ihres Widerrufs über die elektronische Widerrufsfunktion.`;
  try {
    await sendEmail({ to: d.email, subject: `Eingangsbestätigung Ihres Widerrufs (${ref})`, text: body });
    await sendEmail({ to: process.env.ENQUIRY_TO_EMAIL!, subject: `WIDERRUF ${ref} – ${d.name}`, text: body, replyTo: d.email });
    return NextResponse.json({ ok: true, reference: ref });
  } catch (e) {
    console.error("[withdrawal]", e);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}

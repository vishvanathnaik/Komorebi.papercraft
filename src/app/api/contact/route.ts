import { NextResponse } from "next/server";
import { z } from "zod";
import { emailConfigured, makeReference, sendEmail } from "@/lib/email";
import { rateLimit } from "@/lib/forms/rate-limit";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  topic: z.enum(["product", "order", "market", "press", "other"]),
  message: z.string().trim().min(5).max(5000),
  privacy: z.literal(true),
  locale: z.enum(["de", "en"]),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  if (!rateLimit(request, "contact", 5)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "validation", fields: parsed.error.issues.map((i) => String(i.path[0])) }, { status: 422 });
  const d = parsed.data;
  const reference = makeReference("KN");
  const text = `KONTAKTANFRAGE ${reference}\nThema: ${d.topic}\nName: ${d.name}\nE-Mail: ${d.email}\nSprache: ${d.locale}\n\n${d.message}`;
  if (!emailConfigured()) return NextResponse.json({ ok: true, demo: true, reference, preview: text });
  try {
    await sendEmail({ to: process.env.ENQUIRY_TO_EMAIL!, subject: `Kontakt ${reference}: ${d.topic} – ${d.name}`, text, replyTo: d.email });
    return NextResponse.json({ ok: true, demo: false, reference });
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}

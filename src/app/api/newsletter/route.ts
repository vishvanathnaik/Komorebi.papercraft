import { NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/forms/rate-limit";

const schema = z.object({ email: z.string().trim().email().max(200), consent: z.literal(true), locale: z.enum(["de", "en"]), website: z.string().max(0).optional().nullable() });

/**
 * Newsletter signup. No provider is connected yet → demo response, nothing stored.
 * To connect a provider with double opt-in (e.g. Brevo, Mailchimp, Buttondown), implement
 * the call below using NEWSLETTER_PROVIDER / NEWSLETTER_API_KEY / NEWSLETTER_LIST_ID.
 * See docs/ANALYTICS_GUIDE.md → "Newsletter".
 */
export async function POST(request: Request) {
  if (!rateLimit(request, "newsletter", 5)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  if (!process.env.NEWSLETTER_PROVIDER || !process.env.NEWSLETTER_API_KEY) {
    return NextResponse.json({ ok: true, demo: true });
  }
  // Provider integration intentionally not implemented until the owner chooses a provider
  // (and signs a data processing agreement). Fail loudly rather than pretending to subscribe.
  return NextResponse.json({ ok: false, error: "provider_not_implemented" }, { status: 501 });
}

import { NextResponse } from "next/server";
import { enquirySchema, formatEnquiryEmail, ALLOWED_TYPES, MAX_FILES, MAX_FILE_BYTES } from "@/lib/forms/enquiry";
import { emailConfigured, makeReference, sendEmail } from "@/lib/email";
import { rateLimit } from "@/lib/forms/rate-limit";

export async function POST(request: Request) {
  if (!rateLimit(request, "enquiry", 5)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const data: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") data[k] = v;
  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation", fields: parsed.error.issues.map((i) => String(i.path[0])) }, { status: 422 });
  }

  const files = form.getAll("references").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES || files.some((f) => !ALLOWED_TYPES.includes(f.type) || f.size > MAX_FILE_BYTES)) {
    return NextResponse.json({ ok: false, error: "validation", fields: ["references"] }, { status: 422 });
  }

  const reference = makeReference();
  const text = formatEnquiryEmail(parsed.data, reference, files.map((f) => f.name));

  if (!emailConfigured()) {
    // DEMO MODE: nothing is sent or stored. The formatted e-mail is returned so the owner can preview it.
    return NextResponse.json({ ok: true, demo: true, reference, preview: text });
  }

  try {
    const attachments = await Promise.all(
      files.map(async (f) => ({ filename: f.name.replace(/[^\w.\-]/g, "_"), content: Buffer.from(await f.arrayBuffer()).toString("base64") })),
    );
    await sendEmail({
      to: process.env.ENQUIRY_TO_EMAIL!,
      subject: `Anfrage ${reference}: ${parsed.data.bookType} – ${parsed.data.name}`,
      text,
      replyTo: parsed.data.email,
      attachments,
    });
    return NextResponse.json({ ok: true, demo: false, reference });
  } catch (err) {
    console.error("[enquiry] send failed", err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}

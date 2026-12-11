import "server-only";

/** True when a real e-mail provider is configured. Otherwise forms run in demo mode. */
export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL && process.env.ENQUIRY_FROM_EMAIL);
}

type Attachment = { filename: string; content: string /* base64 */ };

/** Sends an e-mail through Resend's HTTP API (no SDK needed). */
export async function sendEmail(opts: { to: string; subject: string; text: string; replyTo?: string; attachments?: Attachment[] }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL,
      to: [opts.to],
      subject: opts.subject,
      text: opts.text,
      reply_to: opts.replyTo,
      attachments: opts.attachments,
    }),
  });
  if (!res.ok) throw new Error(`E-mail provider responded ${res.status}`);
}

/** Short human-friendly reference, e.g. KP-7F3K2Q */
export function makeReference(prefix = "KP") {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  for (const b of bytes) s += alphabet[b % alphabet.length];
  return `${prefix}-${s}`;
}

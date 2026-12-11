/**
 * Client-side delivery for enquiry and contact forms.
 *
 * - With NEXT_PUBLIC_WEB3FORMS_KEY set: the message is posted from the browser to
 *   Web3Forms (https://web3forms.com), which e-mails it to the address the key was
 *   created for. The access key is designed to be public.
 * - Without a key: we fall back to a prefilled e-mail (mailto:) to the business
 *   address, so customers can still reach the founder. Nothing is sent silently.
 */
import { business } from "@/config/site";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

export type DeliverInput = { subject: string; text: string; name: string; email: string };
export type DeliverResult = { mode: "sent" } | { mode: "mailto"; href: string };

export const formsConfigured = () => KEY.length > 0;

export function mailtoHref({ subject, text }: Pick<DeliverInput, "subject" | "text">) {
  const to = business.contactEmail;
  // Keep URLs within what mail apps reliably accept
  const body = text.length > 1800 ? text.slice(0, 1800) + "\n…" : text;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function deliver(input: DeliverInput): Promise<DeliverResult> {
  if (!KEY) return { mode: "mailto", href: mailtoHref(input) };
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: KEY,
      subject: input.subject,
      from_name: "Komorebi Papercraft Website",
      name: input.name,
      email: input.email,
      replyto: input.email,
      message: input.text,
      botcheck: false,
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) throw new Error(json.message || "send_failed");
  return { mode: "sent" };
}

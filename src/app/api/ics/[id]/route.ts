import { events } from "@content/events";

/** Downloadable calendar entry (.ics) for a market date. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const e = events.find((x) => x.id === id && !x.sample);
  if (!e) return new Response("Not found", { status: 404 });
  const d = (iso: string) => iso.replace(/-/g, "");
  const end = new Date(`${e.endDate ?? e.startDate}T00:00:00Z`);
  end.setUTCDate(end.getUTCDate() + 1);
  const esc = (s: string) => s.replace(/[,;\\]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Komorebi Papercraft//Markets//DE", "BEGIN:VEVENT",
    `UID:${e.id}@komorebi-papercraft`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${d(e.startDate)}`, `DTEND;VALUE=DATE:${end.toISOString().slice(0, 10).replace(/-/g, "")}`,
    `SUMMARY:${esc(`Komorebi Papercraft – ${e.name.de}`)}`, `LOCATION:${esc(`${e.venue}${e.address ? `, ${e.address}` : ""}, ${e.city}`)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": `attachment; filename="${e.id}.ics"` } });
}

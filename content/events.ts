/**
 * Market & exhibition calendar. Add one object per event. Past events move to
 * "past" automatically. Set `sample: true` only for demonstration entries —
 * delete those before launch.
 */
export type MarketEvent = {
  id: string;
  sample?: boolean;
  name: { de: string; en: string };
  startDate: string; // ISO date, e.g. "2027-03-14"
  endDate?: string;
  openingHours?: string; // e.g. "11:00–18:00"
  venue: string;
  address?: string;
  city: string;
  url?: string; // official event page
  booth?: string;
  note?: { de: string; en: string };
};

export const events: MarketEvent[] = [
  {
    id: "sample-spring-market",
    sample: true,
    name: { de: "[Beispiel] Frühlingsmarkt für Handgemachtes", en: "[Sample] Spring market for handmade goods" },
    startDate: "2027-04-17",
    endDate: "2027-04-18",
    openingHours: "[Uhrzeit folgt]",
    venue: "[Veranstaltungsort folgt]",
    city: "Berlin",
    note: { de: "Platzhalter – wird durch einen echten Termin ersetzt.", en: "Placeholder – will be replaced with a real date." },
  },
  {
    id: "sample-paper-fair",
    sample: true,
    name: { de: "[Beispiel] Papier- & Buchkunstmesse", en: "[Sample] Paper & book arts fair" },
    startDate: "2027-06-05",
    venue: "[Veranstaltungsort folgt]",
    city: "Berlin",
  },
];

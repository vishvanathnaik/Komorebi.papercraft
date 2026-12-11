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
  // Add real market dates here, e.g.
  // { id: "kunstmarkt-2027-04", name: { de: "…", en: "…" }, startDate: "2027-04-17", venue: "…", city: "Berlin" },
];

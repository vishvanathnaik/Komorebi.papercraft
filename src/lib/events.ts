import { events, type MarketEvent } from "@content/events";

const today = () => new Date().toISOString().slice(0, 10);

export function upcomingEvents(): MarketEvent[] {
  return events.filter((e) => (e.endDate ?? e.startDate) >= today()).sort((a, b) => a.startDate.localeCompare(b.startDate));
}
export function pastEvents(): MarketEvent[] {
  return events.filter((e) => (e.endDate ?? e.startDate) < today()).sort((a, b) => b.startDate.localeCompare(a.startDate));
}
export type { MarketEvent };

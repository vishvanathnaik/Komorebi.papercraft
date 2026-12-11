import type { StockStatus } from "@/lib/catalog/schema";
import type { Dictionary } from "@/i18n";

const dot: Record<StockStatus, string> = {
  in_stock: "bg-moss",
  low_stock: "bg-light",
  made_to_order: "bg-bark",
  sold_out: "bg-sumi-soft/50",
  unique_piece: "bg-thread",
};

export function StockBadge({ status, t }: { status: StockStatus; t: Dictionary }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-sumi-soft">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dot[status]}`} />
      {t.stock[status]}
    </span>
  );
}

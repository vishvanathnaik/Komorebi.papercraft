"use client";
import { useCart } from "@/lib/commerce/cart";

export function CartButton({ label, openLabel }: { label: string; openLabel: string }) {
  const { count, setDrawerOpen, ready } = useCart();
  return (
    <button
      type="button"
      onClick={() => setDrawerOpen(true)}
      className="relative inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-2 text-sm"
      aria-label={`${openLabel} (${ready ? count : 0})`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      <span className="hidden sm:inline">{label}</span>
      {ready && count > 0 ? (
        <span aria-hidden="true" className="absolute -right-0.5 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-moss px-1 text-[0.7rem] text-washi">
          {count}
        </span>
      ) : null}
    </button>
  );
}

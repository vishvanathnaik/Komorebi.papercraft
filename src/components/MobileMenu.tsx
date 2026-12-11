"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

export function MobileMenu({ items, menuLabel, closeLabel, navLabel }: { items: Item[]; menuLabel: string; closeLabel: string; navLabel: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-11 min-w-11 items-center justify-center" aria-haspopup="dialog" aria-expanded={open}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 8h16M4 16h16" /></svg>
        <span className="sr-only">{menuLabel}</span>
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialogRef.current && setOpen(false)}
        aria-label={menuLabel}
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(22rem,88vw)] max-w-none bg-washi p-0 text-sumi backdrop:bg-sumi/40"
      >
        <div className="flex h-full flex-col p-6">
          <button type="button" onClick={() => setOpen(false)} className="ml-auto inline-flex min-h-11 items-center gap-2 text-sm">
            {closeLabel}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <nav aria-label={navLabel} className="mt-8">
            <ul className="space-y-1">
              {items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="block py-2 font-serif text-2xl" aria-current={pathname === it.href ? "page" : undefined}>
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </div>
  );
}

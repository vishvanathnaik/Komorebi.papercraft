"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Props = { href: string; t: string; d: string; external: boolean; refTag?: string };

export function QrLink({ href, t, d, external, refTag }: Props) {
  const target = !external && refTag ? `${href}?ref=${refTag}` : href;
  return (
    <Link href={target} {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className="flex min-h-16 items-center justify-between border border-kraft bg-washi px-5 py-3 transition-colors hover:border-sumi hover:bg-light-soft/40">
      <span><span className="block font-serif text-xl">{t}</span><span className="block text-sm text-sumi-soft">{d}</span></span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Carries the market tag (?ref=…) from the printed QR code into shop and enquiry links. */
export function QrLinkWithRef(props: Omit<Props, "refTag">) {
  const sp = useSearchParams();
  const ref = (sp.get("ref") || "").replace(/[^a-z0-9-_]/gi, "").slice(0, 80);
  return <QrLink {...props} refTag={ref || undefined} />;
}

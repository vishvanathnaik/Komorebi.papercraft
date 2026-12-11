/**
 * Komorebi mark — a digital interpretation of the founder's hand-carved linocut:
 * a sun ring (the "O" of KOMOREBI) with irregular, hand-cut rays.
 * Replace with a vector trace of the original linocut once scanned (see docs/BRAND_GUIDELINES.md).
 */
const RAYS = "M38.7 23.7L46.6 23.5 M38.9 26.6L45.5 27.8 M37.9 29.8L42.7 31.8 M35.5 33.0L39.7 36.3 M33.8 36.0L37.3 40.3 M31.1 37.5L35.4 45.7 M27.2 38.6L29.2 47.8 M24.8 39.5L25.2 45.8 M21.4 38.4L20.2 44.7 M17.1 37.0L13.6 43.7 M14.5 35.5L9.7 41.3 M13.1 33.7L8.7 37.6 M10.3 30.2L4.5 32.9 M9.3 27.2L3.1 28.5 M8.7 23.5L2.6 23.2 M9.3 20.5L0.6 18.4 M10.8 17.2L2.4 12.9 M11.9 15.2L5.0 10.3 M14.1 12.6L10.7 8.7 M17.6 10.0L14.4 3.1 M21.3 9.4L19.9 1.4 M24.2 8.8L24.3 1.8 M28.1 8.9L30.0 2.0 M30.6 11.0L34.3 3.7 M34.0 11.9L39.5 5.2 M35.5 14.4L41.6 9.2 M37.2 16.7L42.2 13.9 M38.0 20.1L46.2 17.9";

export function LogoMark({ className = "h-10 w-10", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={RAYS} stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.75" />
      <circle cx="24" cy="24" r="10.5" fill="#d9a441" opacity="0.35" />
      <circle cx="24" cy="24" r="10.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

/** Wordmark: KOM ◯ REBI, echoing the linocut business cards. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span translate="no" className={`notranslate inline-flex flex-col items-start leading-none ${className}`}>
      <span className="flex items-center font-sans text-[1.3rem] font-light tracking-[0.12em]">
        <span>KOM</span>
        <LogoMark className="-mx-1 -my-2 h-11 w-11" />
        <span>REBI</span>
      </span>
      <span className="mt-1.5 pl-0.5 text-[0.58rem] tracking-[0.5em] text-sumi-soft">PAPERCRAFT</span>
    </span>
  );
}

import { ImageResponse } from "next/og";
import { getDictionary } from "@/i18n";
import { isLocale, LOCALES } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Komorebi Papercraft";
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** Default social preview image per language (replace with real photography later). */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "de");
  const rays = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return { x1: 150 + Math.cos(a) * 92, y1: 150 + Math.sin(a) * 92, x2: 150 + Math.cos(a) * (130 + (i % 3) * 12), y2: 150 + Math.sin(a) * (130 + (i % 3) * 12) };
  });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#f5f0e6", padding: 80, gap: 60 }}>
        <svg width="300" height="300" viewBox="0 0 300 300">
          {rays.map((r, i) => <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="#23211d" strokeWidth="4" strokeLinecap="round" />)}
          <circle cx="150" cy="150" r="70" fill="#c9a24a" />
          <circle cx="150" cy="150" r="70" fill="none" stroke="#23211d" strokeWidth="12" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", color: "#23211d" }}>
          <div style={{ fontSize: 76, letterSpacing: 8 }}>KOMOREBI</div>
          <div style={{ fontSize: 26, letterSpacing: 18, color: "#4a463e" }}>PAPERCRAFT</div>
          <div style={{ fontSize: 34, marginTop: 40, maxWidth: 640, color: "#47522f" }}>{t.meta.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}

import QRCode from "qrcode";
import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { site, business } from "@/config/site";
import { staticPageMeta } from "@/lib/page-meta";
import { LogoMark } from "@/components/Logo";
import { PrintButton } from "@/components/PrintButton";

export const generateMetadata = staticPageMeta(routes.qrPrint, (t) => ({ title: t.qr.printTitle, description: t.qr.printIntro }), { noindex: true });

export default async function QrPrintPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ event?: string }> }) {
  const locale = (await params).locale as Locale;
  const event = ((await searchParams).event || "").replace(/[^a-z0-9-_]/gi, "").slice(0, 60).toLowerCase();
  const t = getDictionary(locale);
  const params2 = new URLSearchParams({ utm_source: "qr", utm_medium: "print", utm_campaign: event || "market" });
  if (event) params2.set("ref", event);
  const target = `${site.url}${href(locale, routes.qr)}?${params2.toString()}`;
  const svg = await QRCode.toString(target, { type: "svg", errorCorrectionLevel: "M", margin: 1, color: { dark: "#23211d", light: "#00000000" } });
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  return (
    <div className="container-page py-10 print:p-0">
      <div className="print:hidden">
        <h1 className="text-4xl">{t.qr.printTitle}</h1>
        <p className="mt-3 max-w-2xl text-sumi-soft">{t.qr.printIntro}</p>
        <form className="mt-6 flex flex-wrap items-end gap-3" method="get">
          <div>
            <label htmlFor="event" className="field-label">{t.qr.eventLabel}</label>
            <input id="event" name="event" defaultValue={event} pattern="[a-zA-Z0-9_\-]*" className="field w-80" />
          </div>
          <button className="btn btn-outline" type="submit">{t.qr.generate}</button>
          <PrintButton label={t.qr.print} />
          <a className="btn btn-outline" href={dataUrl} download={`komorebi-qr${event ? `-${event}` : ""}.svg`}>{t.qr.download}</a>
        </form>
        <p className="mt-3 break-all text-xs text-sumi-soft">→ {target}</p>
        {site.url.includes("localhost") ? <p className="mt-2 text-sm text-thread">⚠ NEXT_PUBLIC_SITE_URL = {site.url} – set the live domain before printing.</p> : null}
      </div>

      {/* Printable card: A6 portrait, sized in mm for print */}
      <div className="mt-10 grid gap-8 print:mt-0 print:block">
        <div className="mx-auto flex w-[105mm] flex-col items-center border border-kraft bg-washi px-[10mm] py-[12mm] text-center print:border-0" style={{ minHeight: "148mm" }}>
          <LogoMark className="h-16 w-16" />
          <p className="mt-2 text-sm font-light tracking-[0.3em]">KOMOREBI PAPERCRAFT</p>
          <img src={dataUrl} alt="QR code" width={220} height={220} className="mt-6 h-[52mm] w-[52mm]" />
          <p className="mt-5 font-serif text-2xl">{t.qr.scanMe}</p>
          <p className="mt-1 text-sm text-sumi-soft">{t.meta.tagline}</p>
          <p className="mt-auto pt-6 text-xs tracking-wider">@{business.instagramHandle}</p>
        </div>
      </div>
    </div>
  );
}

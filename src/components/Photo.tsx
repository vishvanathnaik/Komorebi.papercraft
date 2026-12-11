import Image from "next/image";
import { isStock } from "@/config/stock-photos";

type PhotoProps = {
  src?: string | null;
  alt: string;
  /** Shown on the placeholder: what photo belongs here (art direction note) */
  hint?: string;
  placeholderLabel?: string;
  ratio?: "4/5" | "1/1" | "3/2" | "16/9" | "3/4" | "21/9";
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "moss" | "bark" | "deep" | "ochre" | "rust" | "indigo";
  className?: string;
};

const tones = {
  light: "bg-washi-deep",
  moss: "bg-[#d6d7c3]",
  bark: "bg-[#e2d3c1]",
  deep: "bg-[#c9c3b1]",
  ochre: "bg-[#e6d3a0]",
  rust: "bg-[#dfb9a6]",
  indigo: "bg-[#c3c8d6]",
};

/**
 * Renders a real photo when `src` is set, otherwise an elegant, clearly labelled
 * placeholder. Placeholders are never presented as product photography.
 */
export function Photo({
  src,
  alt,
  hint,
  placeholderLabel = "Foto folgt",
  ratio = "4/5",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  tone = "light",
  className = "",
}: PhotoProps) {
  return (
    <div className={`@container relative overflow-hidden ${tones[tone]} ${className}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
          {isStock(src) ? (
            <span className="absolute bottom-1.5 right-1.5 rounded-sm bg-sumi/55 px-1.5 py-0.5 text-[0.55rem] uppercase tracking-[0.12em] text-washi" title="Symbolfoto / stock photo (Unsplash)">
              Unsplash
            </span>
          ) : null}
        </>
      ) : (
        <div role="img" aria-label={`${placeholderLabel}: ${alt}`} className="absolute inset-0">
          <div className="komorebi-light komorebi-drift absolute -inset-6" aria-hidden="true" />
          <div className="paper-grain absolute inset-0" aria-hidden="true" />
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.13]" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M-5 80 C 20 60, 30 70, 50 45 S 80 30, 105 10" stroke="#23211d" strokeWidth=".3" fill="none" />
            <path d="M-5 95 C 25 75, 40 85, 60 60 S 85 45, 105 30" stroke="#23211d" strokeWidth=".2" fill="none" />
          </svg>
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2" aria-hidden="true">
            <span className="whitespace-nowrap rounded-sm bg-washi/85 px-2 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-sumi-soft @[10rem]:text-[0.68rem]">
              {placeholderLabel}
            </span>
            {hint ? <span className="hidden max-w-[60%] text-right text-[0.72rem] leading-snug text-sumi-soft/90 @[16rem]:block">{hint}</span> : null}
          </div>
        </div>
      )}
    </div>
  );
}

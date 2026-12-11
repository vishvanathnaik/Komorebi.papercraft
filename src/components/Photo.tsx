import Image from "next/image";
import { isStock } from "@/config/stock-photos";
import { LinocutTile, type Motif, type CardTone } from "./Linocut";

const cardTone: Record<string, CardTone> = { light: "ochre", moss: "olive", bark: "rust", deep: "brown", ochre: "ochre", rust: "rust", indigo: "indigo" };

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
  /** Linocut illustration shown when there is no photo */
  motif?: Motif;
  seed?: number;
  caption?: string;
  cardTone?: CardTone;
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
 * Renders a real photo when `src` is set, otherwise a linocut-style illustration
 * card (never presented as product photography). `hint`/`placeholderLabel` are kept
 * for the photo shot list but no longer shown on the page.
 */
export function Photo({
  src,
  alt,
  ratio = "4/5",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  tone = "light",
  className = "",
  motif,
  seed = 7,
  caption,
  cardTone: cardToneOverride,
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
        <LinocutTile motif={motif ?? "sun"} tone={cardToneOverride ?? cardTone[tone]} seed={seed} caption={caption} label={alt} />
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import { Photo } from "./Photo";
import type { Motif, CardTone } from "./Linocut";

type Img = { src: string | null; alt: string; hint?: string; motif?: Motif; tone?: CardTone };

export function ProductGallery({ images, label, showLabel, placeholderLabel }: { images: Img[]; label: string; showLabel: string[]; placeholderLabel: string }) {
  const [active, setActive] = useState(0);
  const img = images[active];
  return (
    <section aria-label={label}>
      <Photo src={img.src} motif={img.motif} cardTone={img.tone} alt={img.alt} hint={img.hint} placeholderLabel={placeholderLabel} ratio="4/5" priority sizes="(min-width:1024px) 50vw, 100vw" />
      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-4 gap-3">
          {images.map((im, i) => (
            <li key={i}>
              <button type="button" onClick={() => setActive(i)} aria-label={showLabel[i]} aria-pressed={i === active}
                className={`block w-full border ${i === active ? "border-sumi" : "border-transparent opacity-75 hover:opacity-100"}`}>
                <Photo src={im.src} motif={im.motif} cardTone={im.tone} alt="" placeholderLabel={String(i + 1)} ratio="1/1" sizes="12vw" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

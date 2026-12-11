import type { ReactNode } from "react";

/** Inline marker for content the founder still needs to provide. Visible on purpose. */
export function Ph({ children }: { children: ReactNode }) {
  return <mark className="ph">{children}</mark>;
}

/** Renders text, highlighting any [BRACKETED PLACEHOLDER] segments. */
export function WithPlaceholders({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) => (p.startsWith("[") && p.endsWith("]") ? <Ph key={i}>{p}</Ph> : <span key={i}>{p}</span>))}
    </>
  );
}

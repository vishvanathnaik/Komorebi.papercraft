import { BookDefs } from "./BookRender";
/**
 * Linocut-style illustrations, drawn in the spirit of the founder's hand-carved
 * KOM◯REBI business cards: one ink colour on a coloured card, radiating cut
 * lines, slightly rough edges. They fill every image slot until real photos exist,
 * so the site looks finished without pretending to show actual products.
 *
 * The rough-edge / ink-grain SVG filters are defined once in <LinocutDefs/> (layout).
 */

export type Motif =
  | "sun"
  | "needle"
  | "signatures"
  | "coptic"
  | "book"
  | "openbook"
  | "marbled"
  | "cards"
  | "press"
  | "leaves"
  | "awl"
  | "stack"
  | "market";

export type CardTone = "olive" | "ochre" | "rust" | "brown" | "moss" | "indigo" | "paper";

const card: Record<CardTone, { bg: string; ink: string; hi: string }> = {
  olive: { bg: "#a9a453", ink: "#1f1d17", hi: "#d9d189" },
  ochre: { bg: "#d0a550", ink: "#2a2117", hi: "#f0d58e" },
  rust: { bg: "#b4583a", ink: "#1f1712", hi: "#e59a74" },
  brown: { bg: "#6b4532", ink: "#f0dcc0", hi: "#a5714f" },
  moss: { bg: "#5f6a3a", ink: "#f2ead2", hi: "#8f9a5c" },
  indigo: { bg: "#2f3c5e", ink: "#efe4cc", hi: "#56658f" },
  paper: { bg: "#efe6d2", ink: "#23211d", hi: "#d9c9a5" },
};

/** Deterministic pseudo-random so server and client render identical markup */
function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function rays(cx: number, cy: number, r0: number, r1: number, n: number, seed: number, jitter = 0.35) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (r() - 0.5) * 0.08;
    const len = r1 * (1 - jitter + r() * jitter * 1.6);
    const start = r0 * (1 + r() * 0.08);
    d += `M${(cx + Math.cos(a) * start).toFixed(1)} ${(cy + Math.sin(a) * start).toFixed(1)}L${(cx + Math.cos(a) * len).toFixed(1)} ${(cy + Math.sin(a) * len).toFixed(1)}`;
  }
  return d;
}

/** Carved "gouge" hatching: short parallel cuts across the card, like the background of the prints */
function gouges(w: number, h: number, seed: number, count = 46) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const x = r() * w;
    const y = r() * h;
    const len = 6 + r() * 16;
    const a = -0.5 + r() * 0.25;
    d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)}`;
  }
  return d;
}

function MotifArt({ motif, ink, hi, seed }: { motif: Motif; ink: string; hi: string; seed: number }) {
  const s = { stroke: ink, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (motif) {
    case "sun":
      return (
        <g>
          <path d={rays(100, 100, 40, 118, 54, seed)} {...s} strokeWidth="2.2" />
          <circle cx="100" cy="100" r="34" fill={hi} opacity=".55" />
          <circle cx="100" cy="100" r="34" {...s} strokeWidth="7" />
        </g>
      );
    case "leaves":
      return (
        <g>
          <path d={rays(150, 30, 10, 130, 22, seed, 0.2)} {...s} strokeWidth="1.4" opacity=".55" />
          {[[60, 70, -30], [95, 110, 20], [55, 140, -10], [130, 150, 35], [140, 85, -45]].map(([x, y, rot], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
              <path d="M0 -26 C 16 -12, 16 12, 0 26 C -16 12, -16 -12, 0 -26 Z" fill={i % 2 ? hi : "none"} stroke={ink} strokeWidth="3" />
              <path d="M0 -22 L0 22 M0 -6 L8 -12 M0 4 L-8 -2 M0 12 L7 6" {...s} strokeWidth="1.6" />
            </g>
          ))}
          {[[40, 40], [120, 60], [80, 170], [170, 120], [30, 110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill={hi} />)}
        </g>
      );
    case "needle":
      return (
        <g>
          <path d={rays(100, 100, 60, 125, 36, seed)} {...s} strokeWidth="1.3" opacity=".5" />
          <path d="M45 160 L150 45" {...s} strokeWidth="6" />
          <path d="M150 45 L158 36" {...s} strokeWidth="2.5" />
          <ellipse cx="54" cy="150" rx="5" ry="10" transform="rotate(42 54 150)" fill="none" stroke={hi} strokeWidth="3" />
          <path d="M54 150 C 30 120, 30 90, 70 92 S 120 130, 150 150 S 175 175, 140 180" {...s} strokeWidth="2.6" strokeDasharray="0" />
        </g>
      );
    case "awl":
      return (
        <g>
          <path d="M30 150 L170 150 M30 150 L100 120 L170 150" {...s} strokeWidth="3" />
          <path d="M45 150 L100 127 L155 150" {...s} strokeWidth="2" opacity=".7" />
          {[60, 80, 100, 120, 140].map((x) => <circle key={x} cx={x} cy={147} r="2.4" fill={ink} />)}
          <path d="M100 40 L100 112" {...s} strokeWidth="4" />
          <rect x="88" y="22" width="24" height="30" rx="10" fill={hi} stroke={ink} strokeWidth="4" />
          <path d={rays(100, 120, 8, 40, 16, seed)} {...s} strokeWidth="1.4" opacity=".6" />
        </g>
      );
    case "signatures":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${30 + i * 6} ${62 + i * 20} L100 ${44 + i * 20} L${170 - i * 6} ${62 + i * 20}`} {...s} strokeWidth={i === 2 ? 4 : 2.6} />
          ))}
          <path d="M100 44 L100 132" {...s} strokeWidth="2" strokeDasharray="5 7" />
          <path d={rays(100, 175, 18, 60, 18, seed)} {...s} strokeWidth="1.5" opacity=".6" />
        </g>
      );
    case "coptic":
      return (
        <g>
          <rect x="62" y="22" width="76" height="156" fill={hi} opacity=".45" />
          <path d="M62 22 L62 178 M138 22 L138 178" {...s} strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${72 + i * 9.5} 24 L${72 + i * 9.5} 176`} {...s} strokeWidth="1.2" opacity=".6" />)}
          {[44, 78, 122, 156].map((y) => (
            <g key={y}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <path key={i} d={`M${64 + i * 9.5} ${y - 6} q 4.75 12 9.5 0`} {...s} strokeWidth="2.4" />
              ))}
            </g>
          ))}
        </g>
      );
    case "book":
      return (
        <g>
          <path d={rays(100, 100, 70, 130, 40, seed)} {...s} strokeWidth="1.4" opacity=".5" />
          <rect x="58" y="36" width="88" height="128" rx="3" fill={hi} stroke={ink} strokeWidth="5" />
          <path d="M70 36 L70 164" {...s} strokeWidth="3" />
          <circle cx="110" cy="92" r="16" {...s} strokeWidth="3.4" />
          <path d={rays(110, 92, 20, 30, 18, seed + 3, 0.2)} {...s} strokeWidth="1.3" />
          <path d="M146 60 L156 60 L156 176 L150 170 L144 176 L144 164" {...s} strokeWidth="2.4" />
        </g>
      );
    case "openbook":
      return (
        <g>
          <path d={rays(100, 150, 30, 120, 30, seed)} {...s} strokeWidth="1.4" opacity=".5" />
          <path d="M100 70 C 75 55, 45 55, 22 62 L22 150 C 45 143, 75 143, 100 158 C 125 143, 155 143, 178 150 L178 62 C 155 55, 125 55, 100 70 Z" fill={hi} stroke={ink} strokeWidth="4.5" />
          <path d="M100 70 L100 158" {...s} strokeWidth="3" />
          {[84, 98, 112, 126].map((y) => <path key={y} d={`M36 ${y - 6} C 55 ${y - 12}, 75 ${y - 12}, 88 ${y - 2} M112 ${y - 2} C 125 ${y - 12}, 145 ${y - 12}, 164 ${y - 6}`} {...s} strokeWidth="1.6" opacity=".75" />)}
        </g>
      );
    case "marbled": {
      const r = rng(seed);
      return (
        <g>
          {Array.from({ length: 13 }, (_, i) => {
            const y = 8 + i * 15;
            const a = 8 + r() * 10;
            const p = r() * 40;
            return <path key={i} d={`M-10 ${y} C ${30 + p} ${y - a}, ${60 + p} ${y + a}, 100 ${y} S ${160 - p} ${y - a}, 210 ${y}`} stroke={i % 3 === 1 ? hi : ink} strokeWidth={i % 3 === 1 ? 5 : 2.2} fill="none" />;
          })}
          {[[50, 60], [140, 120], [90, 165], [160, 40]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="13" fill="none" stroke={ink} strokeWidth="2" />
              <circle cx={x} cy={y} r="6" fill={hi} />
            </g>
          ))}
        </g>
      );
    }
    case "cards":
      return (
        <g>
          {[[-10, 34, 40], [6, 50, 70], [-3, 62, 104]].map(([rot, x, y], i) => (
            <g key={i} transform={`rotate(${rot} ${x + 50} ${y + 30})`}>
              <rect x={x} y={y} width="100" height="62" fill={i === 2 ? hi : "none"} stroke={ink} strokeWidth="3.4" />
              <circle cx={x + 50} cy={y + 31} r="11" fill="none" stroke={ink} strokeWidth="3" />
              <path d={rays(x + 50, y + 31, 14, 26, 14, seed + i, 0.25)} stroke={ink} strokeWidth="1.2" />
            </g>
          ))}
        </g>
      );
    case "press":
      return (
        <g>
          <path d="M100 18 L100 70" {...s} strokeWidth="6" />
          <path d="M66 22 L134 22" {...s} strokeWidth="6" />
          <rect x="36" y="70" width="128" height="16" fill={hi} stroke={ink} strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M48 ${96 + i * 9} L152 ${96 + i * 9}`} {...s} strokeWidth="3" />)}
          <rect x="36" y="150" width="128" height="16" fill={hi} stroke={ink} strokeWidth="4" />
          <path d="M28 182 L172 182" {...s} strokeWidth="4" />
        </g>
      );
    case "stack":
      return (
        <g>
          <path d={rays(100, 40, 14, 70, 22, seed)} {...s} strokeWidth="1.4" opacity=".55" />
          <circle cx="100" cy="40" r="11" {...s} strokeWidth="3.5" />
          {[[40, 154, 124, 0], [50, 132, 108, 1], [36, 110, 128, 0], [56, 90, 96, 1]].map(([x, y, w, f], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height="20" fill={f ? hi : "none"} stroke={ink} strokeWidth="3.6" />
              <path d={`M${x + 8} ${y + 6} L${x + w - 10} ${y + 6} M${x + 8} ${y + 13} L${x + w - 18} ${y + 13}`} {...s} strokeWidth="1.2" opacity=".7" />
            </g>
          ))}
        </g>
      );
    case "market":
      return (
        <g>
          <path d="M28 70 L100 36 L172 70 Z" fill={hi} stroke={ink} strokeWidth="4" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${28 + i * 36} 70 q 18 16 36 0`} {...s} strokeWidth="3" />)}
          <path d="M40 76 L40 172 M160 76 L160 172 M30 132 L170 132" {...s} strokeWidth="4" />
          {[52, 76, 100, 124].map((x, i) => <rect key={x} x={x} y={112 - (i % 2) * 6} width="18" height={20 + (i % 2) * 6} fill={i % 2 ? hi : "none"} stroke={ink} strokeWidth="2.6" />)}
          <circle cx="140" cy="118" r="8" {...s} strokeWidth="2.6" />
        </g>
      );
  }
}

type TileProps = {
  motif?: Motif;
  tone?: CardTone;
  seed?: number;
  /** Short caption carved into the corner, e.g. "Koptische Bindung" */
  caption?: string;
  className?: string;
  label?: string;
};

/** A printed card: coloured stock, carved gouges, the motif in one ink. Fills its parent. */
export function LinocutTile({ motif = "sun", tone = "olive", seed = 7, caption, className = "", label }: TileProps) {
  const c = card[tone];
  return (
    <div className={`absolute inset-0 ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ backgroundColor: c.bg }}>
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <g filter="url(#kp-rough)">
          <path d={gouges(200, 200, seed * 3 + 1)} stroke={c.hi} strokeWidth="1.1" strokeLinecap="round" opacity=".55" />
          <MotifArt motif={motif} ink={c.ink} hi={c.hi} seed={seed} />
        </g>
        <rect width="200" height="200" filter="url(#kp-grain)" opacity=".35" />
      </svg>
      {caption ? (
        <span className="absolute bottom-2.5 left-3 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em]" style={{ color: c.ink, opacity: 0.85 }}>
          {caption}
        </span>
      ) : null}
    </div>
  );
}

/** Large hero print, modelled on the business card: KOM ◯ REBI with radiating cuts. */
export function LinocutHeroCard({ tone = "olive", className = "", label }: { tone?: CardTone; className?: string; label: string }) {
  const c = card[tone];
  return (
    <div className={`relative ${className}`} role="img" aria-label={label} style={{ backgroundColor: c.bg }}>
      <svg viewBox="0 0 340 210" className="h-full w-full">
        <g filter="url(#kp-rough)">
          <path d={gouges(340, 210, 11, 70)} stroke={c.hi} strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
          <path d={rays(170, 105, 46, 205, 64, 5, 0.3)} stroke={c.ink} strokeWidth="2.1" strokeLinecap="round" />
          <rect x="54" y="78" width="232" height="54" fill={c.bg} />
          <circle cx="170" cy="105" r="38" fill={c.bg} />
          <circle cx="170" cy="105" r="34" fill={c.hi} opacity=".5" />
          <circle cx="170" cy="105" r="34" stroke={c.ink} strokeWidth="7" fill="none" />
          <g fill="none" stroke={c.ink} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
            {/* K */}
            <path d="M64 82 L64 128 M64 106 L84 84 M70 100 L86 128" />
            {/* O */}
            <ellipse cx="100" cy="110" rx="9" ry="16" />
            {/* M */}
            <path d="M116 126 L116 96 L124 112 L132 96 L132 126" />
            {/* R */}
            <path d="M212 126 L212 94 Q 228 94 226 104 Q 224 112 212 111 M216 111 L228 126" />
            {/* E */}
            <path d="M246 94 L236 94 L236 126 L246 126 M236 110 L244 110" />
            {/* B */}
            <path d="M256 94 L256 126 M256 94 Q 270 94 268 103 Q 266 110 256 110 Q 272 110 270 119 Q 268 126 256 126" />
            {/* I */}
            <path d="M282 82 L282 128" />
          </g>
        </g>
        <rect width="340" height="210" filter="url(#kp-grain)" opacity=".4" />
      </svg>
    </div>
  );
}

/** SVG filter definitions shared by every linocut graphic. Render once in the layout. */
export function LinocutDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <BookDefs />
        <filter id="kp-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
        </filter>
        <filter id="kp-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="8" result="t" />
          <feColorMatrix in="t" type="matrix" values="0 0 0 0 1  0 0 0 0 0.97  0 0 0 0 0.9  0 0 0 -2.4 1.25" />
        </filter>
      </defs>
    </svg>
  );
}

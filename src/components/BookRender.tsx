/**
 * Generated illustrations of the kinds of books Komorebi makes (quarter-bound
 * hardcovers with a bookcloth spine and hand-painted / marbled cover papers,
 * pocket notebooks, a box set). They are NOT photos of real products and are
 * labelled as illustrations wherever they appear. Replace with real photos via
 * the product's `images[].src`.
 */

export type CoverPattern = "sunset" | "lagoon" | "forest" | "dusk" | "marbled" | "woodblock" | "linen" | "ember";
export type BookKind = "book" | "pocket" | "landscape" | "boxset";

export type BookRenderSpec = {
  kind: BookKind;
  pattern: CoverPattern;
  /** bookcloth spine colour */
  spine: string;
  seed?: number;
  /** background (table) colour */
  bg?: string;
};

function rng(seed: number) {
  let s = (seed * 9301 + 49297) % 233280;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
}

const palettes: Record<CoverPattern, string[]> = {
  sunset: ["#2f8f83", "#e0783e", "#d9506e", "#6fa35a", "#f0a64a", "#3e6fa8", "#e9c46a"],
  lagoon: ["#1d8fb5", "#38b3c9", "#1f6f9b", "#7fd0db", "#2a5f8a"],
  forest: ["#7fa64a", "#a9c25d", "#55803a", "#c8cf6e", "#3f6b37"],
  dusk: ["#2b3f8f", "#4b63b8", "#6a7fc9", "#8e5aa8", "#22336e"],
  marbled: ["#2f5ea8", "#6f97d1", "#1d3d73", "#e9eef5", "#9fbbe0"],
  woodblock: ["#f1ead8", "#2c3f73"],
  linen: ["#d8d1bf", "#cbc3ae", "#e2dccb"],
  ember: ["#c0392b", "#e67e22", "#8e1b2b", "#f2b134", "#6d1a1a"],
};

/** The painted / printed cover paper, drawn into a w×h box at 0,0 */
function CoverPaper({ pattern, w, h, seed, uid }: { pattern: CoverPattern; w: number; h: number; seed: number; uid: string }) {
  const r = rng(seed);
  const pal = palettes[pattern];
  if (pattern === "sunset" || pattern === "ember" || pattern === "dusk") {
    // horizontal, brushed colour bands (like the striped papers on the market table)
    let y = -6;
    const bands = [];
    let i = 0;
    while (y < h + 6) {
      const bh = 6 + r() * 16;
      bands.push(<rect key={i} x={-10} y={y} width={w + 20} height={bh + 4} fill={pal[Math.floor(r() * pal.length)]} opacity={0.75 + r() * 0.25} />);
      y += bh;
      i++;
    }
    return (
      <g>
        <rect width={w} height={h} fill={pal[0]} />
        <g filter="url(#kp-brush)">{bands}</g>
        {Array.from({ length: 26 }, (_, k) => {
          const yy = r() * h;
          return <path key={k} d={`M-4 ${yy.toFixed(1)} Q ${w / 2} ${(yy + (r() - 0.5) * 6).toFixed(1)} ${w + 4} ${(yy + (r() - 0.5) * 4).toFixed(1)}`} stroke={r() > 0.5 ? "#ffffff" : "#1c1a17"} strokeWidth={0.4 + r() * 0.8} opacity={0.12 + r() * 0.12} fill="none" />;
        })}
      </g>
    );
  }
  if (pattern === "lagoon") {
    // vertical brush streaks with a few rectangular patches (like the teal notebook)
    return (
      <g>
        <rect width={w} height={h} fill={pal[0]} />
        <g filter="url(#kp-brush)">
          {Array.from({ length: 22 }, (_, k) => {
            const x = r() * w;
            return <rect key={k} x={x} y={-10} width={3 + r() * 14} height={h + 20} fill={pal[Math.floor(r() * pal.length)]} opacity={0.5 + r() * 0.4} />;
          })}
          <rect x={w * 0.45} y={h * 0.4} width={w * 0.35} height={h * 0.25} fill={pal[2]} opacity=".55" />
        </g>
        {Array.from({ length: 18 }, (_, k) => {
          const x = r() * w;
          return <path key={k} d={`M${x.toFixed(1)} -4 L${(x + (r() - 0.5) * 8).toFixed(1)} ${h + 4}`} stroke="#ffffff" strokeWidth={0.5 + r()} opacity={0.15 + r() * 0.15} />;
        })}
      </g>
    );
  }
  if (pattern === "forest") {
    return (
      <g>
        <rect width={w} height={h} fill={pal[0]} />
        <g filter="url(#kp-brush)">
          {Array.from({ length: 40 }, (_, k) => (
            <ellipse key={k} cx={r() * w} cy={r() * h} rx={6 + r() * 22} ry={3 + r() * 10} fill={pal[Math.floor(r() * pal.length)]} opacity={0.35 + r() * 0.35} />
          ))}
        </g>
      </g>
    );
  }
  if (pattern === "marbled") {
    return (
      <g>
        <rect width={w} height={h} fill={pal[1]} />
        <g filter="url(#kp-marble)">
          {Array.from({ length: 140 }, (_, k) => {
            const cx = r() * w;
            const cy = r() * h;
            const rr = 2 + r() * 7;
            return (
              <g key={k}>
                <circle cx={cx} cy={cy} r={rr} fill={pal[Math.floor(r() * 3)]} />
                <circle cx={cx} cy={cy} r={rr * 0.55} fill={pal[3]} opacity=".85" />
              </g>
            );
          })}
        </g>
      </g>
    );
  }
  if (pattern === "woodblock") {
    // small repeating printed motif, blue on cream (like the patterned cover on the table)
    return (
      <g>
        <rect width={w} height={h} fill={pal[0]} />
        <pattern id={`wb-${uid}`} width="14" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 6 L7 0 L14 6 L7 12 Z" fill="none" stroke={pal[1]} strokeWidth="1.1" />
          <circle cx="7" cy="6" r="1.6" fill={pal[1]} />
          <path d="M0 0 L3 0 M11 0 L14 0" stroke={pal[1]} strokeWidth="1" />
        </pattern>
        <rect width={w} height={h} fill={`url(#wb-${uid})`} opacity=".9" />
      </g>
    );
  }
  // linen: plain natural bookcloth
  return (
    <g>
      <rect width={w} height={h} fill={pal[0]} />
      <rect width={w} height={h} fill="url(#kp-weave)" opacity=".5" />
    </g>
  );
}

/** One quarter-bound hardcover, flat-lay, slightly rotated. */
function Book({ x, y, w, h, pattern, spine, seed, rot, uid, thick = 9, spineFrac = 0.2 }: { x: number; y: number; w: number; h: number; pattern: CoverPattern; spine: string; seed: number; rot: number; uid: string; thick?: number; spineFrac?: number }) {
  const sw = w * spineFrac;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})`}>
      {/* shadow */}
      <rect x={6} y={thick + 8} width={w} height={h} rx="2" fill="#1c1a17" opacity=".22" filter="url(#kp-soft)" />
      {/* page block (fore-edge + tail) */}
      <rect x={4} y={thick} width={w} height={h} rx="1.5" fill="#efe8d6" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${8} ${h + thick - 1 - i * 1.6} L${w + 2} ${h + thick - 1 - i * 1.6}`} stroke="#cdbf9f" strokeWidth=".6" />)}
      <rect x={0} y={thick} width={w} height={h} rx="2" fill={spine} opacity=".9" />
      {/* front board */}
      <clipPath id={`cv-${uid}`}><rect width={w} height={h} rx="2" /></clipPath>
      <g clipPath={`url(#cv-${uid})`}>
        <CoverPaper pattern={pattern} w={w} h={h} seed={seed} uid={uid} />
        {/* bookcloth spine (quarter binding) */}
        <rect width={sw} height={h} fill={spine} />
        <rect width={sw} height={h} fill="url(#kp-weave)" opacity=".35" />
        <rect x={sw - 1.2} width={2.4} height={h} fill="#000" opacity=".18" />
        <rect x={2} width={3} height={h} fill="#fff" opacity=".12" />
        {/* board light */}
        <rect width={w} height={h} fill={`url(#kp-sheen)`} />
      </g>
    </g>
  );
}

export function BookRender({ spec, uid, label, className = "", caption }: { spec: BookRenderSpec; uid: string; label: string; className?: string; caption?: string }) {
  const { kind, pattern, spine, seed = 3, bg = "#efe6d4" } = spec;
  return (
    <div className={`absolute inset-0 ${className}`} role="img" aria-label={label} style={{ backgroundColor: bg }}>
      <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {/* tablecloth print, a nod to the market-stall fabric */}
        <rect width="200" height="250" fill="url(#kp-cloth)" opacity=".5" />
        {kind === "book" ? <Book x={38} y={40} w={124} h={164} pattern={pattern} spine={spine} seed={seed} rot={-4} uid={uid} /> : null}
        {kind === "landscape" ? <Book x={22} y={66} w={160} h={116} pattern={pattern} spine={spine} seed={seed} rot={3} uid={uid} spineFrac={0.14} /> : null}
        {kind === "pocket" ? (
          <>
            <Book x={30} y={92} w={82} h={110} pattern={pattern} spine={spine} seed={seed + 5} rot={-9} uid={`${uid}a`} thick={6} spineFrac={0.22} />
            <Book x={92} y={52} w={82} h={110} pattern={pattern} spine={spine} seed={seed} rot={6} uid={`${uid}b`} thick={6} spineFrac={0.22} />
          </>
        ) : null}
        {kind === "boxset" ? (
          <g>
            {/* open box */}
            <rect x={26} y={118} width={150} height={98} rx="2" fill="#1c1f2b" />
            <rect x={32} y={124} width={138} height={86} fill="#2a2f40" />
            <rect x={26} y={118} width={150} height={98} rx="2" fill="url(#kp-weave)" opacity=".25" />
            <Book x={40} y={30} w={120} h={92} pattern={pattern} spine={spine} seed={seed} rot={-3} uid={`${uid}a`} spineFrac={0.16} />
            <Book x={42} y={132} w={116} h={30} pattern="forest" spine="#1f4a3c" seed={seed + 2} rot={0} uid={`${uid}b`} thick={5} spineFrac={0.16} />
            <Book x={44} y={166} w={112} h={30} pattern="ember" spine="#7a1f2b" seed={seed + 4} rot={0} uid={`${uid}c`} thick={5} spineFrac={0.16} />
          </g>
        ) : null}
      </svg>
      {caption ? (
        <span className="absolute bottom-2 left-2 rounded-sm bg-washi/85 px-1.5 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-sumi-soft">{caption}</span>
      ) : null}
    </div>
  );
}

/** Shared SVG resources for BookRender. Render once (inside LinocutDefs). */
export function BookDefs() {
  return (
    <>
      <filter id="kp-brush" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.25" numOctaves="3" seed="5" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d" />
        <feGaussianBlur in="d" stdDeviation="0.7" />
      </filter>
      <filter id="kp-marble" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="turbulence" baseFrequency="0.06" numOctaves="3" seed="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="26" />
      </filter>
      <filter id="kp-soft"><feGaussianBlur stdDeviation="4" /></filter>
      <pattern id="kp-weave" width="1.2" height="1.2" patternUnits="userSpaceOnUse">
        <path d="M0 0.3 H1.2 M0.3 0 V1.2" stroke="#ffffff" strokeWidth=".2" opacity=".45" />
        <path d="M0 0.9 H1.2 M0.9 0 V1.2" stroke="#000000" strokeWidth=".18" opacity=".25" />
      </pattern>
      <pattern id="kp-cloth" width="28" height="24" patternUnits="userSpaceOnUse">
        <path d="M14 4 L14 20 M14 8 L9 5 M14 8 L19 5 M14 12 L9 9 M14 12 L19 9 M14 16 L9 13 M14 16 L19 13" stroke="#b4583a" strokeWidth=".9" opacity=".45" fill="none" />
      </pattern>
      <linearGradient id="kp-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity=".16" />
        <stop offset=".5" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="1" stopColor="#000000" stopOpacity=".12" />
      </linearGradient>
    </>
  );
}

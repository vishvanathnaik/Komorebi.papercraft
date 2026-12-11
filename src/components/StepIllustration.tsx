/** Minimal line illustrations for each bookmaking step (decorative). */
export function StepIllustration({ step, className = "" }: { step: number; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const art = [
    // paper sheets with grain lines
    <g key="0" {...s}><rect x="10" y="14" width="34" height="40" /><rect x="18" y="8" width="34" height="40" /><path d="M24 14v28M30 14v28M36 14v28M42 14v28" strokeDasharray="2 3" /></g>,
    // folded sheet
    <g key="1" {...s}><path d="M8 44 32 52 56 44 56 14 32 22 8 14Z" /><path d="M32 22v30" /></g>,
    // awl piercing a fold
    <g key="2" {...s}><path d="M10 50h44M32 50V18" /><path d="M32 18l-4-8h8z" /><circle cx="20" cy="50" r="1.5" /><circle cx="44" cy="50" r="1.5" /></g>,
    // stitches
    <g key="3" {...s}><path d="M32 8v48" /><path d="M32 14c8 0 8 8 0 8M32 26c8 0 8 8 0 8M32 38c8 0 8 8 0 8" /><path d="M22 14h10M22 26h10M22 38h10" strokeDasharray="2 2" /></g>,
    // cover boards
    <g key="4" {...s}><rect x="12" y="10" width="40" height="46" rx="1" /><path d="M20 10v46" /><path d="M28 24h16M28 30h12" /></g>,
    // press
    <g key="5" {...s}><path d="M10 50h44M10 18h44M14 18v32M50 18v32M32 6v12" /><rect x="18" y="34" width="28" height="12" /><path d="M26 6h12" /></g>,
  ];
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      {art[step % art.length]}
    </svg>
  );
}

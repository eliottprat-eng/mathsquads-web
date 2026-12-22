// Le carré de côté a + b, découpé étape par étape (dessin seul, sans état).
// a + b vaut toujours 5 : 84 unités SVG par unité.
const U = 84;
const X = 70;
const Y = 60;
const C = 5 * U;

export default function CarreSvg({ etape, a }: { etape: number; a: number }) {
  const b = 5 - a;
  const [A, B] = [a * U, b * U];
  const vu = (n: number) => `transition-opacity duration-700 ${etape >= n ? "opacity-100" : "opacity-0"}`;
  const trous = etape === 2;

  return (
    <svg
      viewBox="0 0 540 520"
      role="img"
      aria-label="Un carré de côté a plus b, découpé en un carré a², un carré b² et deux rectangles ab"
      className="mx-auto h-auto max-h-full w-full font-hand font-bold"
    >
      {/* étapes 0 et 1 : le grand carré, encore vide */}
      <rect x={X} y={Y} width={C} height={C} fill="none" className="stroke-white/80" strokeWidth="4" strokeLinejoin="round" />
      <text x={X + C / 2} y={Y + C / 2 + 20} textAnchor="middle" fontSize="60" className={`fill-white transition-opacity duration-500 ${etape < 2 ? "opacity-100" : "opacity-0"}`}>
        (a + b)²
      </text>

      <g className={vu(1)} fontSize="42" textAnchor="middle">
        <text x={X + A / 2} y={Y - 18} className="fill-white">a</text>
        <text x={X + A + B / 2} y={Y - 18} className="fill-gold-light">b</text>
        <text x={X - 28} y={Y + A / 2 + 12} className="fill-white">a</text>
        <text x={X - 28} y={Y + A + B / 2 + 12} className="fill-gold-light">b</text>
        <path d={`M${X + A} ${Y - 10}v20M${X - 10} ${Y + A}h20`} className="stroke-white" strokeWidth="4" />
      </g>

      <g className={vu(2)} textAnchor="middle" fontSize="52">
        <rect x={X + 5} y={Y + 5} width={A - 10} height={A - 10} rx="6" className="fill-white" />
        <text x={X + A / 2} y={Y + A / 2 + 16} className="fill-ink">a²</text>
        <rect x={X + A + 5} y={Y + A + 5} width={B - 10} height={B - 10} rx="6" className="fill-gold" />
        <text x={X + A + B / 2} y={Y + A + B / 2 + 16} className="fill-ink">b²</text>
      </g>

      {[
        { x: X + A, y: Y, w: B, h: A },
        { x: X, y: Y + A, w: A, h: B },
      ].map((r) => (
        <g key={`${r.x}-${r.y}`} textAnchor="middle" fontSize="52">
          <g className={`transition-opacity duration-500 ${trous ? "opacity-100" : "opacity-0"}`}>
            <rect x={r.x + 7} y={r.y + 7} width={r.w - 14} height={r.h - 14} rx="6" fill="none" className="stroke-coral-light" strokeWidth="3" strokeDasharray="9 9" />
            <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 16} className="fill-coral-light">?</text>
          </g>
          <g className={vu(3)}>
            <rect x={r.x + 5} y={r.y + 5} width={r.w - 10} height={r.h - 10} rx="6" className="fill-coral" />
            <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 16} className="fill-white">ab</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

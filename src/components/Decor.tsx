import { useMemo } from "react";

// Decorative pieces drawn after the Wangu Mungu logo:
// a honeycomb "network" with node dots, and a botanical leaf sprig.

function seededRandom(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type HexNetworkProps = {
  className?: string;
  cols?: number;
  rows?: number;
  /** hexagon radius in viewBox units */
  size?: number;
  /** same seed → same pattern */
  seed?: number;
  /** share of cells drawn (0–1) */
  density?: number;
  lineColor?: string;
  accentColor?: string;
};

export function HexNetwork({
  className,
  cols = 6,
  rows = 5,
  size = 30,
  seed = 3,
  density = 0.7,
  lineColor = "hsl(var(--primary))",
  accentColor = "hsl(var(--leaf))",
}: HexNetworkProps) {
  const { hexes, nodes, width, height } = useMemo(() => {
    const rand = seededRandom(seed);
    const h = Math.sqrt(3) * size;
    const hexes: { d: string; accent: boolean }[] = [];
    const nodeMap = new Map<string, { x: number; y: number; accent: boolean }>();

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (rand() > density) continue;
        const cx = size + c * 1.5 * size;
        const cy = h / 2 + r * h + (c % 2 ? h / 2 : 0);
        const pts = Array.from({ length: 6 }, (_, i) => {
          const a = (Math.PI / 3) * i;
          return { x: +(cx + size * Math.cos(a)).toFixed(2), y: +(cy + size * Math.sin(a)).toFixed(2) };
        });
        hexes.push({ d: `M${pts.map((p) => `${p.x},${p.y}`).join("L")}Z`, accent: rand() < 0.3 });
        for (const p of pts) {
          if (rand() < 0.22) {
            nodeMap.set(`${Math.round(p.x)}:${Math.round(p.y)}`, { ...p, accent: rand() < 0.5 });
          }
        }
      }
    }
    return {
      hexes,
      nodes: [...nodeMap.values()],
      width: size * (1.5 * cols + 0.5),
      height: h * (rows + 0.5),
    };
  }, [cols, rows, size, seed, density]);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} fill="none" aria-hidden="true">
      {hexes.map((hx, i) => (
        <path
          key={i}
          d={hx.d}
          stroke={hx.accent ? accentColor : lineColor}
          strokeOpacity={hx.accent ? 0.9 : 0.5}
          strokeWidth={1}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={size * 0.085} fill={n.accent ? accentColor : lineColor} />
      ))}
    </svg>
  );
}

function leafPath(x: number, up: boolean) {
  const y = (v: number) => (up ? v : 32 - v);
  return `M${x} 16 C${x + 1} ${y(9)} ${x + 7} ${y(5)} ${x + 15} ${y(4)} C${x + 13} ${y(11)} ${x + 8} ${y(15)} ${x} 16Z`;
}

/** Horizontal botanical sprig, coloured with currentColor. */
export function LeafSprig({ className }: { className?: string }) {
  const leaves = [
    { x: 12, up: true },
    { x: 28, up: false },
    { x: 44, up: true },
    { x: 60, up: false },
    { x: 76, up: true },
  ];
  return (
    <svg
      viewBox="0 0 120 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 16 C30 17 70 15 96 16" />
      {leaves.map((l) => (
        <path key={l.x} d={leafPath(l.x, l.up)} fill="currentColor" fillOpacity={0.14} />
      ))}
      <path d="M96 16 C102 11 110 11 118 16 C110 21 102 21 96 16Z" fill="currentColor" fillOpacity={0.14} />
      <path d="M97 16 H116" strokeOpacity={0.6} />
    </svg>
  );
}

/** Small flat-top hexagon glyph. */
export function HexGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 21" className={className} aria-hidden="true" fill="none">
      <path d="M6.5 1h11L23 10.5 17.5 20h-11L1 10.5z" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
      <circle cx="6.5" cy="1" r="1.6" fill="hsl(var(--leaf))" />
      <circle cx="23" cy="10.5" r="1.6" fill="hsl(var(--leaf))" />
    </svg>
  );
}

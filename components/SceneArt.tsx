import type { SceneKind } from "@/lib/destinations";

/**
 * Flat, poster-style illustrations drawn with SVG.
 *
 * These stand in for photos so the site works without downloading any
 * images. Every shape uses the site palette, and `variant` changes the time
 * of day (0 = midday, 1 = morning, 2 = sunset) so pictures of the same kind
 * do not look identical.
 *
 * The drawing area is always 400 x 300 units; CSS decides the real size.
 */

const C = {
  ink: "#0C2A44",
  leafDark: "#0F5535",
  leaf: "#17784A",
  leafLight: "#4FA36E",
  sea: "#2468A8",
  seaLight: "#5D9BD3",
  sand: "#EAD9B5",
  stone: "#8C8A7E",
  stoneLight: "#B9B5A6",
  gold: "#F3B21B",
  white: "#FFFFFF",
};

/** Sky colours and sun position for each time of day. */
const SKIES = [
  { sky: "#CFE6F5", band: "#E6F2FA", sun: "#F3B21B", sunX: 300, sunY: 70 },
  { sky: "#DDEDF0", band: "#F3F8F6", sun: "#F7D36A", sunX: 90, sunY: 95 },
  { sky: "#F2C66D", band: "#F8DFA4", sun: "#FFF3D1", sunX: 210, sunY: 118 },
];

/** A tiny repeatable random-number generator, so drawings never change between renders. */
function seeded(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function Sky({ variant }: { variant: number }) {
  const s = SKIES[variant % SKIES.length];
  return (
    <>
      <rect width="400" height="300" fill={s.sky} />
      <rect y="110" width="400" height="70" fill={s.band} />
      <circle cx={s.sunX} cy={s.sunY} r="24" fill={s.sun} />
    </>
  );
}

function Palm({ x, y, h, lean = 1 }: { x: number; y: number; h: number; lean?: number }) {
  const topX = x + 18 * lean;
  const topY = y - h;
  return (
    <g>
      <path
        d={`M${x} ${y} Q ${x + 4 * lean} ${y - h * 0.6} ${topX} ${topY}`}
        stroke={C.ink}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {[-150, -110, -60, -20, 20].map((angle) => (
        <ellipse
          key={angle}
          cx={topX}
          cy={topY}
          rx="26"
          ry="6"
          fill={C.leafDark}
          transform={`rotate(${angle} ${topX} ${topY}) translate(20 0)`}
        />
      ))}
    </g>
  );
}

function Waves({ y, count = 6, seed = 1 }: { y: number; count?: number; seed?: number }) {
  const rand = seeded(seed);
  return (
    <g stroke={C.white} strokeWidth="2" strokeLinecap="round" opacity="0.55" fill="none">
      {Array.from({ length: count }, (_, i) => {
        const x = 20 + rand() * 340;
        const wy = y + rand() * 30;
        return <path key={i} d={`M${x} ${wy} q 8 -5 16 0 q 8 5 16 0`} />;
      })}
    </g>
  );
}

function Beach({ variant }: { variant: number }) {
  return (
    <>
      <Sky variant={variant} />
      <path d="M0 178 Q 60 118 130 150 T 260 138 T 400 158 V 200 H0Z" fill={C.leafDark} />
      <path d="M0 188 Q 90 160 180 184 T 400 180 V 205 H0Z" fill={C.leaf} />
      <rect y="196" width="400" height="50" fill={C.sea} />
      <Waves y={204} seed={variant + 3} />
      <path d="M0 238 Q 200 214 400 244 V300 H0Z" fill={C.sand} />
      <Palm x={variant === 2 ? 330 : 70} y={268} h={92} lean={variant === 2 ? -1 : 1} />
    </>
  );
}

function Island({ variant }: { variant: number }) {
  return (
    <>
      <Sky variant={variant} />
      <rect y="160" width="400" height="140" fill={C.sea} />
      <rect y="160" width="400" height="10" fill={C.seaLight} />
      <Waves y={215} count={8} seed={variant + 7} />
      <ellipse cx="365" cy="166" rx="40" ry="8" fill={C.leafDark} />
      <ellipse cx="215" cy="186" rx="128" ry="10" fill={C.sand} />
      <path d="M95 184 Q 150 128 215 140 Q 290 120 335 184Z" fill={C.leaf} />
      <path d="M150 150 Q 200 112 250 140 Z" fill={C.leafDark} />
      <Palm x={150} y={180} h={70} lean={-1} />
      <Palm x={285} y={180} h={80} />
      {/* Fishing boat */}
      <g transform={`translate(${variant === 1 ? 250 : 60} 248)`}>
        <path d="M0 0 H70 L58 14 H10Z" fill={C.ink} />
        <rect x="6" y="-2" width="58" height="4" fill={C.gold} />
        <path d="M34 -2 V-40 L56 -8Z" fill={C.white} />
      </g>
    </>
  );
}

function Forest({ variant }: { variant: number }) {
  const rand = seeded(variant + 11);
  const rows = [
    { y: 150, r: 34, fill: C.leafLight },
    { y: 195, r: 38, fill: C.leaf },
    { y: 245, r: 42, fill: C.leafDark },
  ];
  return (
    <>
      <Sky variant={variant} />
      <path d="M0 160 Q 100 110 200 140 T 400 125 V 200 H0Z" fill={C.seaLight} opacity="0.55" />
      {rows.map((row, ri) => (
        <g key={ri}>
          {Array.from({ length: 10 }, (_, i) => {
            const cx = i * 46 - 10 + rand() * 20;
            const cy = row.y + rand() * 18;
            const r = row.r * (0.8 + rand() * 0.4);
            return <circle key={i} cx={cx} cy={cy} r={r} fill={row.fill} />;
          })}
          <rect y={row.y + 10} width="400" height="300" fill={row.fill} />
        </g>
      ))}
      {/* Tall emergent tree */}
      <rect x="300" y="96" width="7" height="120" fill={C.ink} />
      <ellipse cx="303" cy="96" rx="44" ry="18" fill={C.leafDark} />
    </>
  );
}

function Mountain({ variant }: { variant: number }) {
  return (
    <>
      <Sky variant={variant} />
      <path d="M0 190 L60 145 L110 166 L190 78 L240 118 L300 96 L400 150 V300 H0Z" fill={C.seaLight} />
      <path d="M0 222 L80 172 L150 202 L230 138 L320 196 L400 170 V300 H0Z" fill={C.sea} />
      <path d="M0 262 Q 100 222 200 252 T 400 240 V300 H0Z" fill={C.leafDark} />
      {/* Summit flag */}
      <line x1="190" y1="78" x2="190" y2="52" stroke={C.ink} strokeWidth="2.5" />
      <path d="M190 52 L210 58 L190 64Z" fill={C.gold} />
    </>
  );
}

function Fort({ variant }: { variant: number }) {
  const merlons = Array.from({ length: 12 }, (_, i) => 60 + i * 20);
  return (
    <>
      <Sky variant={variant} />
      <rect y="196" width="400" height="16" fill={C.leafDark} />
      <rect y="212" width="400" height="88" fill={C.sea} />
      <Waves y={232} seed={variant + 5} />
      {/* Stone walls with battlements */}
      <rect x="60" y="150" width="236" height="62" fill={C.stone} />
      {merlons.map((x) => (
        <rect key={x} x={x} y="140" width="12" height="12" fill={C.stone} />
      ))}
      <rect x="60" y="150" width="236" height="8" fill={C.stoneLight} />
      <path d="M150 212 V182 Q 165 166 180 182 V212Z" fill={C.ink} />
      <rect x="92" y="172" width="16" height="14" fill={C.ink} />
      <rect x="230" y="172" width="16" height="14" fill={C.ink} />
      {/* Tree growing through the ruins */}
      <rect x="320" y="128" width="9" height="84" fill={C.ink} />
      <circle cx="324" cy="120" r="34" fill={C.leaf} />
      <circle cx="350" cy="134" r="22" fill={C.leafDark} />
      <path d="M0 300 V262 Q 80 246 160 264 Q 250 280 400 258 V300Z" fill={C.leaf} />
    </>
  );
}

function River({ variant }: { variant: number }) {
  const rand = seeded(variant + 21);
  return (
    <>
      <Sky variant={variant} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={i * 36 + rand() * 10} cy={170 + rand() * 14} r={28 + rand() * 10} fill={C.leafDark} />
      ))}
      <rect y="180" width="400" height="120" fill={C.leaf} />
      <path d="M160 182 Q 214 200 190 232 T 120 300 H 320 Q 280 252 300 222 T 240 182Z" fill={C.sea} />
      <Waves y={250} count={4} seed={variant + 9} />
      {/* Canoe with paddler */}
      <g transform="translate(200 258)">
        <path d="M-36 0 Q 0 12 36 0 L30 -4 H-30Z" fill={C.ink} />
        <circle cx="4" cy="-16" r="5" fill={C.ink} />
        <rect x="0" y="-12" width="8" height="10" fill={C.gold} />
        <line x1="14" y1="-20" x2="26" y2="6" stroke={C.ink} strokeWidth="2" />
      </g>
      <circle cx="40" cy="230" r="34" fill={C.leafDark} />
      <circle cx="370" cy="236" r="40" fill={C.leafDark} />
    </>
  );
}

const SCENES: Record<SceneKind, (p: { variant: number }) => React.ReactNode> = {
  beach: Beach,
  island: Island,
  forest: Forest,
  mountain: Mountain,
  fort: Fort,
  river: River,
};

type Props = {
  kind: SceneKind;
  variant?: number;
  /** Describe the picture for screen readers. Leave empty if purely decorative. */
  label?: string;
  className?: string;
};

export default function SceneArt({ kind, variant = 0, label, className }: Props) {
  const Scene = SCENES[kind];
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <Scene variant={variant} />
    </svg>
  );
}

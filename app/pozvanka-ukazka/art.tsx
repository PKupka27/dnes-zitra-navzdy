/**
 * Dekorace ukázkové animované pozvánky – vše kreslené inline SVG (žádné cizí obrázky).
 * Barvy reliéfu se berou z CSS proměnných --env-* nastavených na scéně.
 */

/** Jemný šum pro papír a desky (feTurbulence jako data URI). */
export const NOISE_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.38 0 0 0 0 0.25 0 0 0 0.35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function Leaf({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C 3 -5, 11 -6, 17 0 C 11 6, 3 5, 0 0 Z" />
      <path d="M1.5 0 L 15 0" fill="none" strokeWidth="0.45" stroke="rgba(0,0,0,0.18)" />
    </g>
  );
}

/** Větvička s páry lístků a drobnými bobulemi. */
function Sprig({ x, y, r, s = 1, n = 7 }: { x: number; y: number; r: number; s?: number; n?: number }) {
  const leaves = [];
  for (let i = 0; i < n; i++) {
    const yy = -4 - i * 6.2;
    const ls = 0.62 - i * 0.045;
    leaves.push(<Leaf key={`l${i}`} x={0} y={yy} r={-142} s={ls} />);
    leaves.push(<Leaf key={`r${i}`} x={0} y={yy - 2.8} r={-38} s={ls} />);
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={`M0 0 C 0.6 -14, -0.6 -30, 0 ${-6 - n * 6.2}`} fill="none" strokeWidth="0.8" />
      {leaves}
      <circle cx="0" cy={-7 - n * 6.2} r="1.2" />
    </g>
  );
}

function Blossom({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-3" rx="2" ry="3" transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="1.1" fill="rgba(0,0,0,0.15)" />
    </g>
  );
}

function Berry({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y} q 3 -4 5 -7`} fill="none" strokeWidth="0.5" />
      <circle cx={x + 5.5} cy={y - 8} r="1.5" />
      <circle cx={x + 2.2} cy={y - 5.5} r="1.3" />
      <circle cx={x + 6} cy={y - 4.5} r="1.2" />
    </g>
  );
}

/** Motiv jedné desky – dlaždice 100 × 78, hustě posázená jako reliéfní papír na ukázce. */
function ReliefMotif() {
  return (
    <g>
      <Sprig x={14} y={50} r={-16} s={1} />
      <Sprig x={40} y={80} r={8} s={0.9} n={6} />
      <Sprig x={66} y={46} r={18} s={1} />
      <Sprig x={90} y={82} r={-10} s={0.95} n={6} />
      <Sprig x={30} y={30} r={160} s={0.7} n={5} />
      <Sprig x={80} y={26} r={-165} s={0.7} n={5} />
      <Leaf x={52} y={62} r={-70} s={0.9} />
      <Leaf x={4} y={70} r={-110} s={0.9} />
      <Leaf x={56} y={14} r={30} s={0.8} />
      <Leaf x={24} y={66} r={120} s={0.8} />
      <Blossom x={52} y={40} s={1} />
      <Blossom x={3} y={30} s={0.9} rot={20} />
      <Blossom x={76} y={66} s={0.85} rot={-15} />
      <Blossom x={28} y={8} s={0.8} />
      <Blossom x={97} y={8} s={0.75} rot={30} />
      <Berry x={60} y={76} />
      <Berry x={44} y={20} />
    </g>
  );
}

export function ReliefLayer({ id, side }: { id: string; side: "left" | "right" }) {
  const hi = `${id}-hi`;
  const lo = `${id}-lo`;
  // dlaždice v jednotkách viewBoxu; sudé řádky posunuté o půl dlaždice
  const W = 50;
  const H = 39;
  const mirror = side === "right" ? `translate(${W} 0) scale(-1 1)` : undefined;
  const light = "color-mix(in srgb, var(--env) 40%, #ffffff)";
  const tile = (pid: string, fill: string) => (
    <pattern id={pid} width={W} height={H * 2} patternUnits="userSpaceOnUse">
      <g transform={mirror} fill={fill} stroke={fill}>
        <g transform={`scale(${W / 100} ${H / 78})`}><ReliefMotif /></g>
        <g transform={`translate(${W / 2} ${H}) scale(${W / 100} ${H / 78})`}><ReliefMotif /></g>
        <g transform={`translate(${-W / 2} ${H}) scale(${W / 100} ${H / 78})`}><ReliefMotif /></g>
      </g>
    </pattern>
  );
  return (
    <>
      <svg className="pu-relief pu-relief-lo" viewBox="0 0 100 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>{tile(lo, "var(--env-deep)")}</defs>
        <rect width="100" height="156" fill={`url(#${lo})`} />
      </svg>
      <svg className="pu-relief" viewBox="0 0 100 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>{tile(id, "var(--env-dark)")}</defs>
        <rect width="100" height="156" fill={`url(#${id})`} />
      </svg>
      <svg className="pu-relief pu-relief-hi" viewBox="0 0 100 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>{tile(hi, light)}</defs>
        <rect width="100" height="156" fill={`url(#${hi})`} />
      </svg>
      <span className="pu-grain" />
    </>
  );
}

/** Vosková pečeť s větvičkou, bronzová. */
export function WaxSeal() {
  const pts: string[] = [];
  const n = 48;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const wobble = 1 + 0.035 * Math.sin(a * 7) + 0.02 * Math.cos(a * 11 + 1);
    pts.push(`${(50 + 46 * wobble * Math.cos(a)).toFixed(2)} ${(50 + 46 * wobble * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="pu-wax" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#d9b27a" />
          <stop offset="45%" stopColor="#b0874f" />
          <stop offset="80%" stopColor="#8a6536" />
          <stop offset="100%" stopColor="#6a4b25" />
        </radialGradient>
        <radialGradient id="pu-wax-in" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#c69a5f" />
          <stop offset="100%" stopColor="#8d6836" />
        </radialGradient>
      </defs>
      <polygon points={pts.join(" ")} fill="url(#pu-wax)" />
      <circle cx="50" cy="50" r="35" fill="url(#pu-wax-in)" stroke="#6f4f28" strokeWidth="1.2" opacity="0.95" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="#e2bf88" strokeWidth="0.8" transform="translate(-0.6 -0.8)" opacity="0.7" />
      <g fill="#e6c48f" stroke="#e6c48f" opacity="0.9" transform="translate(0.5 0.6)">
        <path d="M50 78 C 49 64, 51 50, 50 26" fill="none" strokeWidth="2" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => {
          const y = 68 - i * 11;
          const s = 1 - i * 0.12;
          return (
            <g key={i}>
              <g transform={`translate(50 ${y}) rotate(-135) scale(${s})`}>
                <path d="M0 0 C 4 -6, 13 -7, 19 0 C 13 7, 4 6, 0 0 Z" />
              </g>
              <g transform={`translate(50 ${y - 4}) rotate(-45) scale(${s})`}>
                <path d="M0 0 C 4 -6, 13 -7, 19 0 C 13 7, 4 6, 0 0 Z" />
              </g>
            </g>
          );
        })}
        <ellipse cx="50" cy="23" rx="2.4" ry="4" />
      </g>
      <g fill="#6b4c26" stroke="#6b4c26" opacity="0.55">
        <path d="M50 78 C 49 64, 51 50, 50 26" fill="none" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function CornerFlower({ cx, cy, s, rot, fill }: { cx: number; cy: number; s: number; rot: number; fill: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="0" cy="-9" rx="6.5" ry="9.5" transform={`rotate(${a})`} fill={fill} stroke="#b78b74" strokeWidth="0.6" />
      ))}
      <circle r="4" fill="#e3cfa3" />
      <circle r="1.8" fill="#c9a86e" />
    </g>
  );
}

function CornerLeaf({ x, y, r, s, fill }: { x: number; y: number; r: number; s: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C 8 -12, 28 -14, 42 0 C 28 14, 8 12, 0 0 Z" fill={fill} stroke="#7f8a68" strokeWidth="0.5" />
      <path d="M3 0 L 38 0" stroke="#7f8a68" strokeWidth="0.6" fill="none" opacity="0.7" />
    </g>
  );
}

function CornerArt() {
  return (
    <>
      <CornerLeaf x={10} y={70} r={80} s={1.3} fill="#a9b394" />
      <CornerLeaf x={60} y={8} r={10} s={1.3} fill="#9aa686" />
      <CornerLeaf x={40} y={60} r={45} s={1.6} fill="#b4bd9f" />
      <CornerLeaf x={110} y={30} r={-20} s={1.1} fill="#a3ad8d" />
      <CornerLeaf x={30} y={120} r={70} s={1.1} fill="#98a484" />
      <CornerLeaf x={80} y={95} r={30} s={1.2} fill="#adb79a" />
      <g fill="#8f9a7a">
        {[[150, 20], [165, 32], [140, 40], [22, 150], [36, 164], [20, 172]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="3" ry="6" transform={`rotate(${i * 40} ${x} ${y})`} />
        ))}
      </g>
      <CornerFlower cx={62} cy={52} s={2.1} rot={10} fill="#d8ae99" />
      <CornerFlower cx={118} cy={22} s={1.2} rot={30} fill="#c99b85" />
      <CornerFlower cx={24} cy={118} s={1.3} rot={-15} fill="#c99b85" />
      <CornerFlower cx={96} cy={92} s={0.9} rot={0} fill="#d8ae99" />
    </>
  );
}

/** Květiny na pozvánce: dvě protilehlé kytice, vpravo nahoře a vlevo dole. */
export function FloralCorners() {
  return (
    <>
      {(["tr", "bl"] as const).map((c) => (
        <svg key={c} className={'pu-corner pu-corner-' + c} viewBox="0 0 200 200" aria-hidden="true">
          <CornerArt />
        </svg>
      ))}
    </>
  );
}

/** Tenký rámeček se zkosenými rohy. */
export function ChamferFrame() {
  return (
    <svg className="pu-frame" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M5 .5 H95 L99.5 5 V145 L95 149.5 H5 L.5 145 V5 Z"
        fill="none"
        stroke="#a98756"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Propletené iniciály v kruhu. */
export function Monogram({ initials }: { initials: [string, string] }) {
  return (
    <span className="pu-mono">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="none" stroke="#a98756" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="41.5" fill="none" stroke="#cdb791" strokeWidth="1" />
        <text x="62" y="67" textAnchor="middle" className="pu-mono-second">{initials[1]}</text>
        <text x="37" y="62" textAnchor="middle" className="pu-mono-first">{initials[0]}</text>
      </svg>
      <span className="sr-only">{initials[0]} {initials[1]}</span>
    </span>
  );
}

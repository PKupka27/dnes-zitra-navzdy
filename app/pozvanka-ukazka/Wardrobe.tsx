import type { CSSProperties } from 'react';
import './wardrobe.css';

/** Souřadnice scény jsou 400 × 620; stejné rozměry používá wardrobe.css. */
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: (x / 400) * 100 + '%',
  top: (y / 620) * 100 + '%',
  width: (w / 400) * 100 + '%',
  height: (h / 620) * 100 + '%',
});

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id + '-wood'} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#75401f" />
        <stop offset=".18" stopColor="#a46232" />
        <stop offset=".48" stopColor="#b97743" />
        <stop offset=".78" stopColor="#9c582b" />
        <stop offset="1" stopColor="#703a1b" />
      </linearGradient>
      <linearGradient id={id + '-panel'} x1="0" x2=".8" y1="0" y2="1">
        <stop offset="0" stopColor="#c0834e" />
        <stop offset=".5" stopColor="#aa6838" />
        <stop offset="1" stopColor="#8d4b24" />
      </linearGradient>
      <linearGradient id={id + '-dark'} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#a56535" />
        <stop offset=".45" stopColor="#75401e" />
        <stop offset="1" stopColor="#4d2815" />
      </linearGradient>
      <linearGradient id={id + '-brass'} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#f5dfa0" />
        <stop offset=".28" stopColor="#c99b43" />
        <stop offset=".52" stopColor="#f3d88e" />
        <stop offset=".76" stopColor="#a7782d" />
        <stop offset="1" stopColor="#79531d" />
      </linearGradient>
      <linearGradient id={id + '-inside'} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#3e2b20" />
        <stop offset=".5" stopColor="#71513a" />
        <stop offset="1" stopColor="#4a3020" />
      </linearGradient>
      <pattern id={id + '-paper'} width="24" height="32" patternUnits="userSpaceOnUse">
        <path d="M12 2 L16 12 L12 22 L8 12 Z M0 28 Q12 22 24 28" fill="#c9a77d" opacity=".13" />
        <circle cx="12" cy="28" r="1.2" fill="#e6c79c" opacity=".2" />
      </pattern>
    </defs>
  );
}

function Grain({ x, y, w, h, n = 24 }: { x: number; y: number; w: number; h: number; n?: number }) {
  return (
    <g fill="none" pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const xx = x + ((i + 0.5) / n) * w;
        const amp = 1.2 + ((i * 7) % 5) * 0.65;
        const dir = i % 2 ? 1 : -1;
        return (
          <path
            key={i}
            d={'M' + xx.toFixed(2) + ' ' + y +
              ' C ' + (xx + amp * dir).toFixed(2) + ' ' + (y + h * .28).toFixed(2) +
              ', ' + (xx - amp * dir * 1.5).toFixed(2) + ' ' + (y + h * .62).toFixed(2) +
              ', ' + (xx + amp * .4).toFixed(2) + ' ' + (y + h)}
            stroke={i % 3 === 0 ? '#e0a66e' : '#4d2813'}
            strokeWidth={i % 4 === 0 ? 1.05 : .55}
            opacity={i % 3 === 0 ? .22 : .2}
          />
        );
      })}
    </g>
  );
}

function Rosette({ x, y, r = 7, fill = '#c58b55' }: { x: number; y: number; r?: number; fill?: string }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <circle r={r + 1.5} cy="1" fill="#4e2a16" opacity=".65" />
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cy={-r * .52} rx={r * .32} ry={r * .55}
          transform={'rotate(' + i * 45 + ')'} fill={fill} stroke="#70401f" strokeWidth=".7" />
      ))}
      <circle r={r * .32} fill="#d9a16b" stroke="#70401f" strokeWidth=".8" />
    </g>
  );
}

function Shell({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + s + ' ' + (flip ? -s : s) + ')'}>
      <path d="M-30 0 C-32 -9 -25 -15 -20 -15 C-19 -25 -10 -29 -6 -26 C-4 -34 4 -34 6 -26 C10 -29 19 -25 20 -15 C25 -15 32 -9 30 0 C16 5 -16 5 -30 0Z"
        fill="#c58b52" stroke="#542e17" strokeWidth="1.5" />
      {[-25, -17, -9, 0, 9, 17, 25].map((xx, i) => (
        <path key={xx} d={'M0 1 Q' + xx * .55 + ' -10 ' + xx + ' ' + (-29 + Math.abs(i - 3) * 5)}
          fill="none" stroke="#7c4824" strokeWidth="1.7" strokeLinecap="round" />
      ))}
      <path d="M-28 -2 C-15 2 15 2 28 -2" fill="none" stroke="#e0ad78" strokeWidth="1.3" />
      <path d="M-8 3 Q0 11 8 3 Q0 0 -8 3Z" fill="#a66b3b" stroke="#542e17" />
    </g>
  );
}

function Scroll({ x, y, s = 1, mirror = false }: { x: number; y: number; s?: number; mirror?: boolean }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + (mirror ? -s : s) + ' ' + s + ')'} fill="none" strokeLinecap="round">
      <path d="M0 0 C18 8 29 -8 47 -5 C65 -2 65 17 52 19 C42 21 37 11 44 6 C49 3 54 8 50 12"
        stroke="#4e2915" strokeWidth="5" />
      <path d="M0 -1 C18 7 29 -9 47 -6 C65 -3 65 16 52 18 C42 20 37 10 44 5 C49 2 54 7 50 11"
        stroke="#d39a61" strokeWidth="2.2" />
      <path d="M17 -1 C15 -15 26 -20 34 -18 C32 -8 26 -3 17 -1Z M28 1 C35 15 42 15 44 13"
        fill="#b97b45" stroke="#5e351b" strokeWidth="1" />
    </g>
  );
}

function Cabinet() {
  const id = 'puw-cab';
  const u = (s: string) => 'url(#' + id + '-' + s + ')';
  return (
    <svg className="pu-w-cabinet" viewBox="0 0 400 620" aria-hidden="true">
      <Defs id={id} />
      <ellipse cx="200" cy="606" rx="170" ry="10" fill="#4b3020" opacity=".2" />
      <ellipse cx="200" cy="604" rx="145" ry="5" fill="#3b2619" opacity=".22" />

      {/* nožky */}
      <path d="M48 558 H91 C87 576 69 578 70 592 L77 603 H43 C49 592 39 584 48 558Z" fill={u('wood')} stroke="#4c2916" strokeWidth="2" />
      <path d="M352 558 H309 C313 576 331 578 330 592 L323 603 H357 C351 592 361 584 352 558Z" fill={u('wood')} stroke="#4c2916" strokeWidth="2" />

      {/* korpus */}
      <rect x="38" y="105" width="324" height="435" fill={u('wood')} stroke="#4c2916" strokeWidth="2" />

      {/* vyřezávaný nástavec */}
      <path d="M38 99 V85 C66 85 70 76 88 73 C111 69 119 53 139 49 C157 45 166 29 181 28 Q190 27 200 17 Q210 27 219 28 C234 29 243 45 261 49 C281 53 289 69 312 73 C330 76 334 85 362 85 V99Z"
        fill={u('wood')} stroke="#4c2916" strokeWidth="2" />
      <path d="M53 91 V87 C80 84 88 78 101 76 C124 72 132 57 149 54 C165 51 176 38 190 36 Q200 32 200 30 Q200 32 210 36 C224 38 235 51 251 54 C268 57 276 72 299 76 C312 78 320 84 347 87 V91Z"
        fill="none" stroke="#d9a16b" strokeWidth="1.6" />
      <circle cx="200" cy="12" r="6" fill="#b67b46" stroke="#4c2916" strokeWidth="1.5" />
      <path d="M196 18 H204 L203 25 H197Z" fill="#8e5129" />
      <Shell x={200} y={76} s={1.25} />
      <Scroll x={157} y={69} s={.95} mirror />
      <Scroll x={243} y={69} s={.95} />

      {/* římsa */}
      <path d="M25 93 H375 V102 Q375 106 367 106 H33 Q25 106 25 102Z" fill={u('dark')} stroke="#4c2916" strokeWidth="1.5" />
      <path d="M28 95 H372" stroke="#dca66f" strokeWidth="2" />
      <rect x="32" y="106" width="336" height="12" fill={u('panel')} stroke="#4c2916" strokeWidth="1.2" />
      {Array.from({ length: 28 }, (_, i) => (
        <g key={i}>
          <rect x={36 + i * 11.8} y="108" width="6.5" height="8" rx=".7" fill="#c48a54" />
          <path d={'M' + (43 + i * 11.8) + ' 108v8'} stroke="#5a311a" strokeWidth="1.3" />
        </g>
      ))}
      <rect x="37" y="118" width="326" height="10" fill={u('dark')} stroke="#4c2916" />

      {/* vnitřek */}
      <rect x="57" y="128" width="286" height="405" fill={u('inside')} />
      <rect x="65" y="136" width="270" height="388" fill={u('paper')} />
      <path d="M57 128 H343 L329 145 H71Z" fill="#382316" />
      <path d="M57 128 L71 145 V518 L57 533Z" fill="#85502b" />
      <path d="M343 128 L329 145 V518 L343 533Z" fill="#70401f" />
      <path d="M57 533 L71 518 H329 L343 533Z" fill="#a96c3d" />

      {/* boční soustružené sloupky */}
      {[40, 343].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="128" width="21" height="17" rx="1" fill={u('dark')} stroke="#4c2916" />
          <rect x={x} y="145" width="17" height="365" fill={u('wood')} stroke="#54301a" />
          {[4, 8.5, 13].map((o) => (
            <g key={o}>
              <path d={'M' + (x + o) + ' 157 V498'} stroke="#5b311a" strokeWidth="1.8" />
              <path d={'M' + (x + o + 1.1) + ' 157 V498'} stroke="#d69e68" strokeWidth=".8" opacity=".8" />
            </g>
          ))}
          <rect x={x - 2} y="145" width="21" height="6" fill="#c48a54" stroke="#54301a" />
          <rect x={x - 2} y="503" width="21" height="6" fill="#c48a54" stroke="#54301a" />
          <rect x={x - 2} y="510" width="21" height="23" fill={u('wood')} stroke="#4c2916" />
          <Rosette x={x + 8.5} y={521.5} r={4.5} />
        </g>
      ))}

      {/* podstavec se šuplíkem */}
      <rect x="32" y="532" width="336" height="10" fill={u('dark')} stroke="#4c2916" strokeWidth="1.4" />
      <path d="M35 534 H365" stroke="#dca66f" strokeWidth="1.5" />
      <rect x="41" y="542" width="318" height="25" fill={u('wood')} stroke="#4c2916" strokeWidth="1.4" />
      <rect x="65" y="546" width="270" height="17" rx="2" fill={u('panel')} stroke="#60351c" />
      <path d="M67 560 H333 V548" fill="none" stroke="#d29b64" strokeWidth=".8" />
      {[126, 274].map((x) => (
        <g key={x}>
          <path d={'M' + (x - 11) + ' 553 Q' + x + ' 565 ' + (x + 11) + ' 553'} fill="none" stroke="#59391a" strokeWidth="4" strokeLinecap="round" />
          <path d={'M' + (x - 11) + ' 552 Q' + x + ' 563 ' + (x + 11) + ' 552'} fill="none" stroke={u('brass')} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={x - 11} cy="552" r="2.5" fill={u('brass')} />
          <circle cx={x + 11} cy="552" r="2.5" fill={u('brass')} />
        </g>
      ))}
      <rect x="30" y="567" width="340" height="11" rx="2" fill={u('dark')} stroke="#4c2916" strokeWidth="1.4" />
      <path d="M33 569 H367" stroke="#c88c55" strokeWidth="1.5" />
      <path d="M91 578 H309 V582 Q278 582 266 588 Q245 596 224 586 Q200 578 176 586 Q155 596 134 588 Q122 582 91 582Z"
        fill={u('wood')} stroke="#4c2916" strokeWidth="1.4" />
    </svg>
  );
}

function DoorFront({ side }: { side: 'left' | 'right' }) {
  const id = 'puw-front-' + side;
  const u = (s: string) => 'url(#' + id + '-' + s + ')';
  return (
    <svg viewBox="0 0 150 424" preserveAspectRatio="none" aria-hidden="true">
      <Defs id={id} />
      <g transform={side === 'right' ? 'translate(150 0) scale(-1 1)' : undefined}>
        <rect x="0" y="0" width="150" height="424" fill={u('wood')} />
        <Grain x={3} y={3} w={144} h={418} n={38} />
        <rect x="1.5" y="1.5" width="147" height="421" fill="none" stroke="#4e2a16" strokeWidth="3" />
        <rect x="5" y="5" width="140" height="414" fill="none" stroke="#d79e68" strokeWidth="1" opacity=".75" />

        {/* horní vyřezávaná kazeta */}
        <path d="M17 286 V66 C17 40 39 32 52 24 C64 16 86 16 98 24 C111 32 133 40 133 66 V286Z"
          fill="#60351c" stroke="#4c2916" strokeWidth="2" />
        <path d="M21 282 V67 C21 44 42 36 54 28 C66 21 84 21 96 28 C108 36 129 44 129 67 V282Z"
          fill={u('panel')} stroke="#dba675" strokeWidth="1.5" />
        <Grain x={27} y={65} w={96} h={210} n={22} />
        <path d="M28 275 V69 C28 49 46 42 57 35 C68 29 82 29 93 35 C104 42 122 49 122 69 V275Z"
          fill="none" stroke="#75401f" strokeWidth="1.5" />

        <ellipse cx="75" cy="139" rx="34" ry="61" fill="#78421f" stroke="#57301a" strokeWidth="2" />
        <ellipse cx="75" cy="137" rx="32" ry="59" fill="#b77743" stroke="#dfad7b" strokeWidth="1.6" />
        <ellipse cx="75" cy="137" rx="26" ry="52" fill="#9d5b30" stroke="#6e3c1e" strokeWidth="1.3" />
        <Rosette x={75} y={137} r={17} />
        <Shell x={75} y={116} s={.48} />
        <Shell x={75} y={159} s={.48} flip />
        <path d="M75 79 V88 M75 187 V196" stroke="#e0b07e" strokeWidth="1.5" />

        <Shell x={75} y={63} s={.63} />
        <path d="M75 207 V253" stroke="#62351b" strokeWidth="3" />
        <path d="M75 217 C57 215 52 204 54 201 C65 202 73 208 75 217Z M75 230 C93 228 98 217 96 214 C85 215 77 221 75 230Z M75 244 C57 242 49 231 50 228 C62 228 72 235 75 244Z"
          fill="#c88e57" stroke="#60351c" strokeWidth="1" />
        <path d="M75 253 l-9 9 9 9 9 -9Z" fill="#c88e57" stroke="#60351c" />

        {/* spodní kazeta */}
        <rect x="17" y="315" width="116" height="91" rx="2" fill="#60351c" stroke="#4c2916" strokeWidth="2" />
        <rect x="21" y="319" width="108" height="83" fill={u('panel')} stroke="#dba675" strokeWidth="1.4" />
        <Grain x={27} y={325} w={96} h={71} n={18} />
        <path d="M75 325 L119 360 L75 396 L31 360Z" fill="none" stroke="#6d3b1d" strokeWidth="2" />
        <path d="M75 329 L113 360 L75 391 L37 360Z" fill="none" stroke="#d39c67" strokeWidth="1" />
        <Rosette x={75} y={360} r={10} />
        <Rosette x={43} y={360} r={3.5} />
        <Rosette x={107} y={360} r={3.5} />

        {/* příčka a řezby */}
        <path d="M17 300 H133" stroke="#5d321b" strokeWidth="1.5" />
        <path d="M17 302 H133" stroke="#d69e68" strokeWidth="1" />
        {[[11, 13], [139, 13], [11, 411], [139, 411]].map(([x, y]) => (
          <circle key={x + '-' + y} cx={x} cy={y} r="2.5" fill="#d4a06a" stroke="#5d321b" strokeWidth=".7" />
        ))}

        {/* mosazné panty */}
        {[48, 363].map((y) => (
          <g key={y}>
            <rect x="0" y={y - 12} width="5" height="24" rx="1.5" fill={u('brass')} stroke="#67471e" strokeWidth=".8" />
            <path d={'M4 ' + (y - 5) + ' H17 Q24 ' + y + ' 17 ' + (y + 5) + ' H4Z'} fill={u('brass')} stroke="#67471e" strokeWidth=".8" />
            <circle cx="16" cy={y} r="1.3" fill="#65451f" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Handle() {
  return (
    <svg viewBox="0 0 40 64" aria-hidden="true">
      <path d="M20 2 C25 2 25 8 29 10 C37 14 36 22 31 26 C35 33 32 40 27 43 C25 48 24 51 20 55 C16 51 15 48 13 43 C8 40 5 33 9 26 C4 22 3 14 11 10 C15 8 15 2 20 2Z"
        fill="#d8b465" stroke="#66451d" strokeWidth="1.5" />
      <path d="M20 6 C22 11 30 12 31 18 C32 24 26 26 27 30 C30 36 24 42 20 48 C16 42 10 36 13 30 C14 26 8 24 9 18 C10 12 18 11 20 6Z"
        fill="#b68a38" stroke="#f2dda5" strokeWidth="1" />
      <circle cx="20" cy="20" r="6" fill="#f0d79a" stroke="#66451d" strokeWidth="1.2" />
      <ellipse cx="20" cy="39" rx="12" ry="18" fill="none" stroke="#4d3219" strokeWidth="5.5" />
      <ellipse cx="19.5" cy="38" rx="12" ry="18" fill="none" stroke="#e4c47f" strokeWidth="3.2" />
      <path d="M10 29 Q8 40 12 47" fill="none" stroke="#fff0bd" strokeWidth="1.3" />
    </svg>
  );
}

function Lock({ side }: { side: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 48 76" aria-hidden="true">
      <path d="M24 3 C30 3 29 10 35 12 C43 15 40 23 37 27 C42 34 36 40 32 42 C31 48 28 52 24 55 C20 52 17 48 16 42 C12 40 6 34 11 27 C8 23 5 15 13 12 C19 10 18 3 24 3Z"
        fill="#d6b164" stroke="#60411c" strokeWidth="1.5" />
      <circle cx="24" cy="12" r="1.5" fill="#68491f" />
      <circle cx="24" cy="24" r="4.5" fill="#302013" />
      <path d="M21.5 26 L19 38 H29 L26.5 26Z" fill="#302013" />
      {side === 'right' && (
        <g className="pu-w-key">
          <path d="M24 26 V43" stroke="#5a3b18" strokeWidth="5" />
          <path d="M24 26 V43" stroke="#f0d28c" strokeWidth="2.5" />
          <path d="M24 40 C12 40 11 57 24 59 C37 57 36 40 24 40Z" fill="#dcb96d" stroke="#60411c" strokeWidth="1.8" />
          <path d="M24 44 C17 44 17 54 24 55 C31 54 31 44 24 44Z" fill="#8b512a" stroke="#60411c" />
          <path d="M24 59 V64" stroke="#634526" strokeWidth="2" />
          <path d="M20 64 H28 L32 75 H16Z" fill="#7b4930" stroke="#55331f" />
          <path d="M21 66 L20 74 M24 66 V75 M27 66 L28 74" stroke="#b77c4d" strokeWidth=".8" />
        </g>
      )}
    </svg>
  );
}

function DoorBack({ side }: { side: 'left' | 'right' }) {
  const id = 'puw-back-' + side;
  return (
    <svg viewBox="0 0 150 424" preserveAspectRatio="none" aria-hidden="true">
      <Defs id={id} />
      <rect width="150" height="424" fill={'url(#' + id + '-wood)'} />
      <rect width="150" height="424" fill="#3e2414" opacity=".18" />
      <Grain x={4} y={4} w={142} h={416} n={30} />
      <rect x="2" y="2" width="146" height="420" fill="none" stroke="#4c2916" strokeWidth="4" />
      <rect x="16" y="17" width="118" height="269" fill="none" stroke="#60351c" strokeWidth="3" />
      <rect x="19" y="20" width="112" height="263" fill="none" stroke="#c68d58" strokeWidth="1" />
      <rect x="16" y="312" width="118" height="94" fill="none" stroke="#60351c" strokeWidth="3" />
    </svg>
  );
}

export const WARDROBE_CARD_STYLE = box(64, 134, 272, 393);

export function Wardrobe({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <>
      <Cabinet />
      <div className="pu-w-doors">
        {(['left', 'right'] as const).map((side) => (
          <div key={side} className={'pu-w-door pu-w-door-' + side}
            style={box(side === 'left' ? 59 : 200, 128, 141, 405)}>
            <div className="pu-w-face">
              <DoorFront side={side} />
              <button type="button"
                className={'pu-w-handle pu-w-handle-' + side}
                onClick={onOpen}
                aria-label={side === 'left' ? 'Otevřít skříň levým úchytem' : 'Otevřít skříň pravým úchytem'}
                aria-expanded={open}
                tabIndex={-1}
                aria-hidden={open || undefined}>
                <Handle />
              </button>
              {side === 'right' ? (
                <button type="button" className="pu-w-lock"
                  onClick={onOpen}
                  aria-label="Odemknout skříň a otevřít pozvánku"
                  aria-expanded={open}
                  tabIndex={open ? -1 : 0}
                  aria-hidden={open || undefined}>
                  <Lock side={side} />
                </button>
              ) : null}
            </div>
            <div className="pu-w-face pu-w-back">
              <DoorBack side={side} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

import { useId, type CSSProperties, type ReactNode } from 'react';
import { Media } from '@nf/components/Media';

/*
 * Image placeholder for the demos. Swap for <img> later: same ratio, same caption slot.
 * Scenes are drawn with semantic colors so they follow the theme and mode.
 * --demo-indigo / --demo-indigo-soft: the glaze color (deep in both modes, see demos.css).
 */

const c = (role: string) => `var(--nf-color-${role})`;
const indigo = 'var(--demo-indigo)';
const indigoSoft = 'var(--demo-indigo-soft)';

type SceneFn = (id: string, seed: number, pattern?: FlukePattern) => ReactNode;

/** Marks on the underside of a fluke (one per whale; Whale Song). */
export type FlukePattern = 'spots' | 'rim' | 'scars' | 'dot' | 'half' | 'notched' | 'speckled' | 'crescents';

/** Bellflower (kikyo): five pointed petals around (50, 50) in a 100 × 100 box. */
export function Bellflower() {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((r) => (
        <path key={r} d="M50 52C33 42 33 18 50 3 67 18 67 42 50 52Z" transform={`rotate(${r} 50 50)`} />
      ))}
    </g>
  );
}

/**
 * Humpback whale from the side, head to the left (360 × 96): a stout body tapering to a thin tail stock, the flukes
 * horizontal (seen edge-on: a thin blade), a small dorsal hump, a long pectoral fin under the body, the mouth line along
 * the jaw (a cut: draw with fill-rule evenodd).
 */
export const whalePath =
  'M4 44C20 36 50 30 90 28C150 24 200 26 236 32L248 27 256 34C280 38 300 40 320 40L330 39C342 37 352 36 360 37C352 41 342 43 332 43L320 44C300 46 270 50 230 58C200 66 150 70 110 68C70 66 30 60 4 44Z' +
  'M98 66C130 76 172 86 214 94C182 94 136 86 120 70Z' +
  'M8 46C30 51 58 55 88 55C58 58 30 55 8 46Z';

/** Humpback fluke above the water line (y = 200): serrated trailing edge, notch in the middle. */
const flukePath =
  'M186 214 192 152C160 148 112 130 64 92 88 88 104 94 120 100 132 96 144 106 156 102 168 112 180 110 192 122L200 130 208 122C220 110 232 112 244 102 256 106 268 96 280 100 296 94 312 88 336 92 288 130 240 148 208 152L214 214Z';

const sky = (id: string, top: string, bottom: string) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={c(top)} />
      <stop offset="1" stopColor={c(bottom)} />
    </linearGradient>
  </defs>
);

/** A bowl: body + rim. */
const bowl = (x: number, y: number, w: number, body = indigo, rim = indigoSoft) => (
  <g>
    <path d={`M${x} ${y}h${w}q-${w * 0.04} ${w * 0.46}-${w / 2} ${w * 0.5}-${w * 0.46}-${w * 0.04}-${w / 2}-${w * 0.5}z`} fill={body} />
    <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={w * 0.08} fill={rim} />
  </g>
);

/** Kokeniwa: the stepping stones of mossGarden (x, y, radius). */
const mossStones = [[84, 163, 30], [214, 166, 24], [330, 162, 28]];

const scenes = {
  /* ---------- Kikyo: crafts and daily tools ---------- */
  wheel: (id) => (
    <>
      <defs>
        <radialGradient id={id} cx="0.55" cy="0.5" r="0.7">
          <stop offset="0" stopColor="var(--demo-ground-light)" />
          <stop offset="1" stopColor="var(--demo-ground-deep)" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      {[150, 118, 88, 60].map((r, i) => (
        <ellipse key={r} cx="220" cy="200" rx={r} ry={r * 0.32} fill="none" stroke={c('outline')} strokeOpacity={0.2 + i * 0.08} strokeWidth="2" />
      ))}
      <path d="M180 200c-6-40 0-70 10-90h60c10 20 16 50 10 90z" fill={indigo} />
      <ellipse cx="220" cy="110" rx="30" ry="6" fill={indigoSoft} />
      {/* turning: a soft arc around the pot */}
      <path d="M96 214a128 40 0 0 0 250 0" fill="none" stroke={indigoSoft} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </>
  ),
  room: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-fill')} />
      <rect x="230" y="30" width="130" height="170" fill={c('surface-fill')} opacity="0.9" />
      <path d="M295 30v170M230 115h130" stroke={c('outline-variant')} strokeWidth="3" />
      <path d="M230 200 120 300h170l70-100z" fill={c('surface-fill')} opacity="0.35" />
      <rect x="40" y="170" width="150" height="8" fill={c('outline')} opacity="0.5" />
      {bowl(56, 150, 50)}
      <rect x="126" y="132" width="16" height="38" rx="4" fill={c('secondary-fill')} opacity="0.7" />
      <rect x="150" y="146" width="24" height="24" rx="3" fill={c('tertiary-fill')} opacity="0.3" />
    </>
  ),
  clay: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-high-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M90 230c10-60 70-90 120-86s96 34 104 86z" fill={c('outline')} opacity="0.35" />
      <path d="M130 228c6-34 40-52 76-50s56 20 60 50z" fill={c('outline')} opacity="0.35" />
      <path d="M150 182c20-14 74-14 100 4l-6 14c-28-12-62-12-88 0z" fill={indigo} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={120 + i * 34} cy={250 + (i % 2) * 10} r={3 + (i % 3)} fill={c('on-surface-variant')} opacity="0.3" />
      ))}
    </>
  ),
  throw: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-fill')} />
      <ellipse cx="200" cy="230" rx="150" ry="26" fill={c('outline')} opacity="0.2" />
      <path d="M160 230c4-50 10-90 14-130h52c4 40 10 80 14 130z" fill={c('outline')} opacity="0.5" />
      <ellipse cx="200" cy="100" rx="26" ry="6" fill={c('surface-container-high-fill')} />
      <path d="M300 200h50l-6 40h-38z" fill={indigo} />
      <ellipse cx="325" cy="200" rx="25" ry="5" fill={indigoSoft} />
      <path d="M120 120c26 4 40 20 48 40M280 120c-26 4-40 20-48 40" stroke={c('on-surface-variant')} strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3" />
    </>
  ),
  glaze: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-high-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M90 180h220l-16 100H106z" fill={c('surface-container-high-fill')} />
      <ellipse cx="200" cy="180" rx="110" ry="16" fill={indigo} />
      <g transform="rotate(-18 200 110)">{bowl(150, 90, 100, c('surface-container-fill'), indigo)}</g>
      <path d="M196 150v26M214 148v20" stroke={indigo} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  fire: (id) => (
    <>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor={c('warning-container-fill')} />
          <stop offset="1" stopColor={c('surface-container-high-fill')} />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={c('surface-container-high-fill')} />
      <path d="M90 300V160q110-110 220 0v140z" fill={`url(#${id})`} />
      <path d="M160 300c-10-40 20-60 14-96 30 24 40 50 30 96zM214 300c-6-30 12-46 10-70 20 18 26 40 18 70z" fill={c('warning-fill')} opacity="0.5" />
      <path d="M90 160q110-110 220 0" stroke={c('outline')} strokeWidth="6" fill="none" opacity="0.4" />
      {bowl(178, 222, 44)}
    </>
  ),
  kiln: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-high-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M0 236 400 120v180H0z" fill={c('tertiary-fill')} opacity="0.18" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${56 + i * 58} ${236 - i * 17}q29-36 58 0z`} fill={c('surface-container-fill')} stroke={c('outline')} strokeOpacity="0.4" strokeWidth="2" />
      ))}
      <path d="M352 120q-12-30 8-50t-4-50" stroke={c('on-surface-variant')} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.25" />
    </>
  ),
  bowl: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-high-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <ellipse cx="200" cy="236" rx="120" ry="12" fill={c('outline')} opacity="0.2" />
      {bowl(100, 130, 200)}
      <path d="M118 152q82 20 164 0" stroke={indigoSoft} strokeWidth="2" fill="none" opacity="0.5" />
    </>
  ),
  tenugui: () => (
    <>
      <rect width="400" height="300" fill={indigo} />
      {Array.from({ length: 9 }, (_, row) =>
        Array.from({ length: 13 }, (_, col) => (
          <circle key={`${row}-${col}`} cx={10 + col * 32 + (row % 2) * 16} cy={12 + row * 36} r="7" fill={indigoSoft} opacity="0.85" />
        )),
      )}
    </>
  ),
  spatula: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-fill')} />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M-20 ${30 + i * 36}q120 ${i % 2 ? 14 : -12} 220 0t220 ${i % 3 ? 8 : -10}`} fill="none" stroke={c('tertiary-fill')} strokeOpacity="0.18" strokeWidth="2" />
      ))}
      <g transform="rotate(-24 200 150)">
        <rect x="60" y="138" width="200" height="22" rx="11" fill={c('secondary-container-fill')} />
        <path d="M250 128h70q24 0 24 21t-24 21h-70z" fill={c('secondary-container-fill')} />
        <path d="M80 149h160" stroke={c('secondary-fill')} strokeOpacity="0.3" strokeWidth="2" />
      </g>
    </>
  ),
  katakuchi: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <ellipse cx="190" cy="232" rx="110" ry="10" fill={c('outline')} opacity="0.2" />
      <path d="M110 130h170l40-14-26 34q-10 74-94 80-80-6-90-100z" fill="var(--demo-porcelain)" stroke={c('outline')} strokeWidth="2" />
      <ellipse cx="195" cy="130" rx="85" ry="12" fill={c('surface-container-high-fill')} />
      <g transform="translate(276 186) scale(0.5)" fill={c('secondary-fill')} opacity="0.8">
        <Bellflower />
      </g>
    </>
  ),
  mat: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-low-fill')} />
      {Array.from({ length: 41 }, (_, i) => (
        <path key={`v${i}`} d={`M${i * 10} 0v300`} stroke={c('outline')} strokeOpacity="0.15" />
      ))}
      {Array.from({ length: 31 }, (_, i) => (
        <path key={`h${i}`} d={`M0 ${i * 10}h400`} stroke={c('outline')} strokeOpacity="0.15" />
      ))}
      {bowl(140, 120, 120)}
    </>
  ),
  basket: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-fill')} />
      <ellipse cx="200" cy="230" rx="140" ry="14" fill={c('outline')} opacity="0.2" />
      <path d="M70 120h260q-14 100-130 110Q84 220 70 120z" fill={c('secondary-container-fill')} />
      {Array.from({ length: 11 }, (_, i) => {
        const x = 80 + i * 24;
        return <path key={i} d={`M${x} 122Q${x + (200 - x) * 0.1} 180 ${200 + (x - 200) * 0.55} 226`} stroke={c('secondary-fill')} strokeOpacity="0.35" strokeWidth="2" fill="none" />;
      })}
      {[0, 1, 2, 3].map((i) => (
        <path key={`r${i}`} d={`M${76 + i * 6} ${144 + i * 22}q124 ${30 - i * 4} ${248 - i * 12} 0`} stroke={c('secondary-fill')} strokeOpacity="0.35" strokeWidth="2" fill="none" />
      ))}
      <ellipse cx="200" cy="120" rx="130" ry="14" fill="none" stroke={c('secondary-fill')} strokeOpacity="0.5" strokeWidth="4" />
    </>
  ),
  blossom: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'secondary-container-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M0 60q120 30 220 0t180 10" stroke={c('on-surface-variant')} strokeWidth="5" fill="none" opacity="0.3" />
      {[[60, 70], [130, 82], [200, 64], [270, 60], [340, 72], [100, 40], [240, 36]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={10 + (i % 3) * 3} fill={c('secondary-fill')} opacity="0.3" />
      ))}
      {bowl(90, 168, 96)}
      {bowl(206, 182, 76)}
    </>
  ),
  drying: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-low-fill')} />
      <path d="M20 50q180 30 360 0" stroke={c('outline')} strokeWidth="3" fill="none" />
      {[40, 120, 200, 280].map((x, i) => (
        <path key={x} d={`M${x} ${56 + (i === 1 || i === 2 ? 10 : 4)}h64v${190 - i * 12}h-64z`} fill={indigo} opacity={0.9 - i * 0.15} />
      ))}
    </>
  ),
  logs: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-fill')} />
      {[[110, 190], [200, 190], [290, 190], [155, 120], [245, 120]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="44" fill={c('surface-container-high-fill')} stroke={c('tertiary-fill')} strokeOpacity="0.3" strokeWidth="3" />
          {[30, 18, 8].map((r) => (
            <circle key={r} cx={x} cy={y} r={r} fill="none" stroke={c('tertiary-fill')} strokeOpacity="0.22" strokeWidth="2" />
          ))}
        </g>
      ))}
    </>
  ),
  repair: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-high-fill')} />
      <rect x="60" y="210" width="280" height="10" rx="5" fill={c('outline')} opacity="0.3" />
      <path d="M250 80l70 120" stroke={c('on-surface-variant')} strokeWidth="6" strokeLinecap="round" opacity="0.5" />
      <path d="M246 72l10 18" stroke={c('warning-fill')} strokeWidth="8" strokeLinecap="round" />
      {bowl(80, 140, 140)}
      <path d="M110 150l26 30 -8 22" stroke={c('warning-fill')} strokeWidth="3" fill="none" />
    </>
  ),
  vat: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-high-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <ellipse cx="200" cy="170" rx="150" ry="50" fill={c('surface-container-fill')} stroke={c('outline')} strokeOpacity="0.4" strokeWidth="4" />
      <ellipse cx="200" cy="170" rx="128" ry="38" fill={indigo} />
      <ellipse cx="180" cy="160" rx="40" ry="10" fill={indigoSoft} opacity="0.35" />
      <circle cx="240" cy="176" r="6" fill={indigoSoft} opacity="0.5" />
      <circle cx="226" cy="182" r="4" fill={indigoSoft} opacity="0.5" />
    </>
  ),
  kintsugi: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-low-fill')} />
      <ellipse cx="200" cy="236" rx="110" ry="10" fill={c('outline')} opacity="0.2" />
      {bowl(110, 130, 180)}
      <path d="M150 140l20 26-6 24 22 30M250 136l-16 30 18 22" stroke={c('warning-fill')} strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),

  /* ---------- Hidamari: what was observed (light from the upper left, shadows to the lower right) ---------- */
  petal: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-low-fill')} />
      <ellipse cx="222" cy="168" rx="104" ry="104" fill={c('outline')} opacity="0.12" />
      <g transform="translate(110 46) scale(2.1)" fill={indigo}>
        <Bellflower />
      </g>
      <circle cx="215" cy="151" r="10" fill={indigoSoft} />
    </>
  ),
  wall: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      {/* one soft shaft from the upper left */}
      <path d="M40 0h120l200 300H200z" fill={c('surface-fill')} opacity="0.7" />
      <rect y="220" width="400" height="80" fill={c('surface-container-high-fill')} />
      {/* the shadow falls to the lower right */}
      <ellipse cx="238" cy="226" rx="70" ry="10" fill={c('outline')} opacity="0.25" />
      {bowl(150, 180, 90)}
    </>
  ),
  /** Workshop shelf, wide: the band of light enters the top edge right of centre; the bowl and the flower sit in the right third. */
  shelf: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-high-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M212 0h56l120 300H300z" fill={c('surface-fill')} opacity="0.85" />
      <rect y="214" width="400" height="10" fill={c('outline')} opacity="0.35" />
      <ellipse cx="300" cy="216" rx="46" ry="6" fill={c('outline')} opacity="0.25" />
      {bowl(240, 176, 70)}
      <rect x="326" y="150" width="14" height="64" rx="6" fill={c('surface-container-high-fill')} stroke={c('outline')} strokeOpacity="0.4" />
      <path d="M333 150c0-30 4-52 10-70" stroke={c('outline')} strokeWidth="2" fill="none" />
      <g transform="translate(326 56) scale(0.34)" fill={indigo}>
        <Bellflower />
      </g>
    </>
  ),
  ripple: (id) => (
    <>
      {sky(id, 'surface-container-low-fill', 'surface-container-high-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <ellipse cx="200" cy="160" rx="180" ry="110" fill={indigo} />
      {[36, 70, 104, 138].map((r, i) => (
        <ellipse key={r} cx="200" cy="160" rx={r} ry={r * 0.6} fill="none" stroke={indigoSoft} strokeOpacity={0.7 - i * 0.15} strokeWidth="2" />
      ))}
      <circle cx="200" cy="160" r="5" fill={indigoSoft} />
    </>
  ),
  dapple: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-high-fill')} />
      {[
        [80, 60, 26], [150, 110, 18], [250, 70, 30], [320, 150, 22], [120, 200, 34], [230, 230, 20], [300, 250, 14], [50, 150, 14],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={r} ry={r * 0.7} fill={c('effect-sunlight')} opacity="0.55" transform={`rotate(-27 ${x} ${y})`} />
      ))}
      {[
        [190, 160, 40], [70, 110, 30], [330, 60, 34],
      ].map(([x, y, r]) => (
        <ellipse key={`l${x}`} cx={x} cy={y} rx={r} ry={r * 0.4} fill={c('outline')} opacity="0.18" transform={`rotate(-27 ${x} ${y})`} />
      ))}
    </>
  ),

  /* ---------- Whale Song: the sea ---------- */
  song: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-low-fill')} />
      {Array.from({ length: 48 }, (_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 0.55) * 90 + Math.sin(i * 0.17) * 40);
        return <rect key={i} x={14 + i * 7.8} y={150 - h / 2} width="4" height={h} rx="2" fill={i % 6 ? c('primary-fill') : c('tertiary-fill')} opacity={0.35 + (i % 5) * 0.1} />;
      })}
    </>
  ),
  buoy: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-low-fill')} />
      {[40, 80, 120, 160, 200].map((r, i) => (
        <circle key={r} cx="200" cy="170" r={r} fill="none" stroke={c('tertiary-fill')} strokeOpacity={0.45 - i * 0.08} strokeWidth="2" />
      ))}
      <path d="M190 170h20l-4-60h-12z" fill={c('tertiary-fill')} />
      <circle cx="200" cy="104" r="6" fill={c('primary-fill')} />
      <path d="M0 175q50-10 100 0t100 0 100 0 100 0v125H0z" fill={c('surface-fill')} opacity="0.8" />
    </>
  ),
  /** Fluke; `pattern` = the whale's marks (white / black on the underside); without it, seed moves white marks. */
  fluke: (id, seed, pattern) => {
    const white = c('surface-on-fill');
    const black = c('surface-fill');
    const clip = `${id}-clip`;
    // drawn inside the fluke's outline
    const marks: Record<FlukePattern, ReactNode> = {
      spots: (
        <>
          <rect width="400" height="300" fill={white} opacity="0.85" />
          {[[128, 118, 11], [252, 116, 9], [292, 108, 7]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={black} />)}
        </>
      ),
      rim: <path d={flukePath} fill="none" stroke={white} strokeWidth="8" opacity="0.85" />,
      scars: (
        <>
          <rect width="400" height="300" fill={white} opacity="0.85" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${86 + i * 12} ${96 + i * 4}l70 34`} stroke={black} strokeWidth="3" strokeLinecap="round" />)}
        </>
      ),
      dot: <circle cx="250" cy="116" r="7" fill={white} opacity="0.9" />,
      half: <rect width="200" height="300" fill={white} opacity="0.85" />,
      notched: (
        <>
          <rect x="196" y="96" width="8" height="56" fill={white} opacity="0.85" />
          {[[96, 90], [142, 100], [258, 100], [304, 92]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill={`url(#${id})`} />)}
        </>
      ),
      speckled: (
        <>
          <rect width="400" height="300" fill={white} opacity="0.85" />
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={84 + ((i * 53) % 236)} cy={98 + ((i * 17) % 46)} r={1.5 + (i % 3)} fill={black} />
          ))}
        </>
      ),
      crescents: (
        <>
          <path d="M66 92q34 2 56 28q-30-14-56-28z" fill={white} opacity="0.9" />
          <path d="M334 92q-34 2-56 28q30-14 56-28z" fill={white} opacity="0.9" />
        </>
      ),
    };
    return (
      <>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={c('surface-container-high-fill')} />
            <stop offset="0.66" stopColor={c('surface-container-fill')} />
            <stop offset="0.66" stopColor={c('primary-container-fill')} />
            <stop offset="1" stopColor={c('surface-fill')} />
          </linearGradient>
          <clipPath id={clip}>
            <path d={flukePath} />
          </clipPath>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        {/* dot: a calf, a smaller fluke */}
        <g transform={pattern === 'dot' ? 'translate(70 70) scale(0.65)' : undefined}>
          <path d={flukePath} fill={black} />
          {pattern ? (
            <g clipPath={`url(#${clip})`}>{marks[pattern]}</g>
          ) : (
            [0, 1, 2, 3].map((i) => (
              <ellipse
                key={i}
                cx={(seed * 47 + i * 61) % 2 ? 110 + ((seed * 31 + i * 23) % 80) : 230 + ((seed * 29 + i * 37) % 80)}
                cy={112 + ((seed * 13 + i * 11) % 24)}
                rx={6 + ((seed + i) % 4) * 3}
                ry="4"
                fill={white}
                opacity="0.6"
              />
            ))
          )}
        </g>
        <path d="M150 200q50 10 100 0M120 210q80 14 160 0" stroke={c('primary-fill')} strokeOpacity="0.4" strokeWidth="2" fill="none" />
      </>
    );
  },
  /** Photo-ID sheet: one fluke, a grid and reference marks. */
  catalog: () => (
    <>
      <rect width="400" height="300" fill={c('surface-container-low-fill')} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`g${i}`} d={`M${40 + i * 40} 30v240M40 ${30 + i * 30}h320`} stroke={c('outline-variant')} strokeOpacity="0.6" />
      ))}
      <g transform="translate(0 20)">
        <path d={flukePath} fill={c('secondary-fill')} opacity="0.55" />
      </g>
      <circle cx="140" cy="128" r="10" fill="none" stroke={c('tertiary-fill')} strokeWidth="2" />
      <circle cx="268" cy="134" r="10" fill="none" stroke={c('tertiary-fill')} strokeWidth="2" />
    </>
  ),
  calf: (id) => (
    <>
      {sky(id, 'primary-container-fill', 'surface-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M150 0h40l70 300H90zM260 0h16l50 300h-60z" fill={c('primary-fill')} opacity="0.07" />
      <path d={whalePath} fillRule="evenodd" transform="translate(30 130)" fill={c('secondary-fill')} opacity="0.55" />
      <path d={whalePath} fillRule="evenodd" transform="translate(210 96) scale(0.45)" fill={c('secondary-fill')} opacity="0.7" />
    </>
  ),
  cape: (id) => (
    <>
      {sky(id, 'surface-container-high-fill', 'surface-container-low-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M0 170 70 90l50 40 60-70 70 80 50-30 100 80z" fill={c('surface-container-low-fill')} />
      <rect y="170" width="400" height="130" fill={c('surface-fill')} opacity="0.75" />
      <g transform="translate(130 92) scale(0.5)">
        <path d={flukePath} fill={c('surface-container-high-fill')} />
      </g>
    </>
  ),
  boat: (id) => (
    <>
      {sky(id, 'surface-container-high-fill', 'surface-container-low-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M250 170q40-50 90-34 30 10 60 34z" fill={c('surface-container-low-fill')} />
      <circle cx="300" cy="80" r="30" fill={c('primary-fill')} opacity="0.35" />
      <rect y="170" width="400" height="130" fill={c('surface-fill')} opacity="0.7" />
      <path d="M120 168h120l-14 16H136z" fill={c('on-surface-variant')} />
      <path d="M170 168v-40l30 40z" fill={c('on-surface-variant')} opacity="0.7" />
    </>
  ),

  /* ---------- Kokeniwa: the moss garden ---------- */
  /** The garden after rain, wide: low mounds of moss between stepping stones, a drop on each tip.
   *  Everything sits in the band y 126–174, so a short strip (any width) still shows it. */
  mossGarden: (id) => (
    <>
      {sky(id, 'scene-sky', 'surface-container-low-fill')}
      <rect width="400" height="300" fill={`url(#${id})`} />
      <rect y="160" width="400" height="132" fill={c('scene-earth')} />
      {/* moss first, the stones over it; no mound within (stone radius + its own rx) of a stone.
          Small cushions fill the ground between the stones, the larger mounds stand among them */}
      {Array.from({ length: 48 }, (_, i) => {
        const x = 2 + i * 8.4 + ((i * 5) % 3) * 1.5;
        const w = 7 + ((i * 7) % 4) * 2;
        if (mossStones.some(([s, , r]) => Math.abs(x - s) < r + w * 0.6)) return null;
        return <ellipse key={`c${i}`} cx={x} cy={161} rx={w} ry={w * 0.55} fill={c('primary-fill')} opacity={0.38 + ((i * 3) % 4) * 0.08} />;
      })}
      {Array.from({ length: 18 }, (_, i) => {
        const x = 8 + i * 22.4 + ((i * 7) % 5) * 2;
        const w = 14 + ((i * 5) % 4) * 4;
        const h = 8 + ((i * 3) % 5) * 3;
        if (mossStones.some(([s, , r]) => Math.abs(x - s) < r + w)) return null;
        return (
          <g key={`m${i}`}>
            <ellipse cx={x} cy={160} rx={w} ry={h} fill={c('primary-fill')} opacity={0.5 + ((i * 2) % 4) * 0.12} />
            {i % 2 === 0 && <circle cx={x + 3} cy={160 - h + 2} r="1.8" fill={c('scene-glint')} stroke={c('primary-fill')} strokeOpacity="0.5" strokeWidth="0.6" />}
          </g>
        );
      })}
      {mossStones.map(([x, y, r]) => (
        <ellipse key={`s${x}`} cx={x} cy={y} rx={r} ry={r * 0.22} fill={c('surface-container-high-fill')} stroke={c('outline')} strokeOpacity="0.3" />
      ))}
      {/* a low row in front, below the stones' lower edge */}
      {Array.from({ length: 30 }, (_, i) => {
        const x = 4 + i * 13.6 + ((i * 3) % 4) * 2;
        const w = 8 + ((i * 5) % 3) * 3;
        return <ellipse key={`f${i}`} cx={x} cy={178} rx={w} ry={w * 0.45} fill={c('primary-fill')} opacity={0.55 + ((i * 2) % 3) * 0.12} />;
      })}
    </>
  ),
  /** One bed, close up (seed = the moss: 1 スナゴケ star rosettes, 2 ハイゴケ creeping fronds, 3 タマゴケ round capsules, 4 スギゴケ upright tufts). */
  mossBed: (id, seed) => {
    const xs = Array.from({ length: 11 }, (_, i) => 18 + i * 36 + ((i * 13) % 7) * 2);
    const leaf = c('primary-fill');
    const plants = {
      1: xs.map((x, i) => (
        <g key={x} transform={`translate(${x} ${178 - (i % 3) * 14})`} fill={leaf} opacity={0.6 + (i % 3) * 0.15}>
          {[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M0 0 3-14 0-18-3-14z" transform={`rotate(${r})`} />)}
        </g>
      )),
      2: [130, 160, 190, 220].map((y, i) => (
        <g key={y} stroke={leaf} strokeWidth="2" fill="none" strokeLinecap="round" opacity={0.55 + i * 0.12}>
          <path d={`M-10 ${y}q100-24 210 0t210 0`} />
          {xs.map((x) => <path key={x} d={`M${x} ${y - 4}l8-10M${x + 10} ${y - 4}l8-9`} />)}
        </g>
      )),
      3: xs.map((x, i) => (
        <g key={x} opacity={0.65 + (i % 3) * 0.12}>
          <path d={`M${x} 176q-2-30 4-${44 + (i % 4) * 8}`} stroke={c('on-surface-variant')} strokeWidth="1.5" fill="none" />
          <circle cx={x + 4} cy={132 - (i % 4) * 8} r="6" fill={leaf} />
        </g>
      )),
      4: xs.map((x, i) => (
        <g key={x} stroke={leaf} strokeWidth="2" strokeLinecap="round" opacity={0.6 + (i % 3) * 0.14}>
          <path d={`M${x} 190V${120 - (i % 3) * 12}`} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x} ${128 - (i % 3) * 12 + k * 14}l-9-8M${x} ${128 - (i % 3) * 12 + k * 14}l9-8`} />)}
        </g>
      )),
    }[seed as 1 | 2 | 3 | 4] ?? null;
    return (
      <>
        {sky(id, 'scene-sky', 'surface-container-low-fill')}
        <rect width="400" height="300" fill={`url(#${id})`} />
        <path d="M0 196q100-36 200-26t200 6V300H0z" fill={c('scene-leaf')} />
        <rect y="200" width="400" height="100" fill={c('scene-earth')} />
        {plants}
      </>
    );
  },
} satisfies Record<string, SceneFn>;

export type DemoScene = keyof typeof scenes;

export interface DemoImageProps {
  scene: DemoScene;
  /** Variation of the scene (fluke marks). */
  seed?: number;
  /** fluke: the whale's marks. */
  pattern?: FlukePattern;
  /** Focus when cropped (SVG preserveAspectRatio alignment), e.g. "xMidYMax". Default: centre. */
  focus?: string;
  /** CSS aspect-ratio, e.g. "16 / 9". Default: 4 / 3 (or the class's own). */
  ratio?: string;
  /** What the final image shows, e.g. "仮の図：工房の手元" (a placeholder until the photo). Shown small at the bottom right. */
  caption: string;
  /** Fills its parent (card media slot, backdrop). */
  fill?: boolean;
  /** Caption over the image (default) or under it. */
  captionPlacement?: 'below' | 'overlay';
  /** Corner of the caption. Default: bottom-end. */
  captionPosition?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
  /** Standalone image: a figure read with its caption. Default: decorative. */
  meaningful?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Placeholder image (Media): one scene, fixed ratio, a small caption naming the photo to come. */
export function DemoImage({ scene, seed = 1, pattern, focus = 'xMidYMid', ratio, caption, meaningful, fill, captionPlacement = 'overlay', captionPosition, className, style }: DemoImageProps) {
  const id = useId();
  return (
    <Media
      className={['demo-image', className].filter(Boolean).join(' ')}
      style={style}
      ratio={ratio}
      caption={caption}
      captionPlacement={captionPlacement}
      captionPosition={captionPosition}
      fill={fill}
      decorative={!meaningful}
      rounded={meaningful}
    >
      <svg viewBox="0 0 400 300" preserveAspectRatio={`${focus} slice`} focusable="false" aria-hidden="true">
        {scenes[scene](id, seed, pattern)}
      </svg>
    </Media>
  );
}

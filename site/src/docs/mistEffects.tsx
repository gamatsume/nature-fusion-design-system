import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Asamoya, Nijimi } from '@nf/effects';
import { useMotionStill } from '@nf/effects/material/motion';
import type { ImageEffectName } from '@nf/effects/material/catalog';
import { Kiribare } from '@nf/components/Kiribare';
import { Kirie } from '@nf/components/Kirie';
import { Hero } from '@nf/components/Hero';
import { Button } from '@nf/components/Button';
import oceanPhoto from '../assets/images/home/h03-ocean-1456.webp';
import './mistEffects.css';

/* ---------- placeholder scenes in mist (drawn here; colors from the theme's tokens at the element) ---------- */

type SceneKind = 'ridges' | 'lake' | 'forest' | 'window';
type Rgb = [number, number, number];

const W = 1600;
const H = 1000;

const parse = (c: string): Rgb => {
  const m = c.match(/[\d.]+/g) ?? ['255', '255', '255'];
  return [Number(m[0]), Number(m[1]), Number(m[2])];
};
const mix = (a: Rgb, b: Rgb, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`;
/** Mix of two "rgb(r g b)" strings (as `mix`). */
const mixRgb = (a: string, b: string, t: number) => mix(parse(a), parse(b), t);
const lum = ([r, g, b]: Rgb) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

/** Colors of the scene from the semantic tokens at `el`: sky, light, ground and ink. */
function palette(el: Element) {
  const probe = document.createElement('i');
  probe.style.display = 'none';
  el.appendChild(probe);
  const read = (v: string) => {
    probe.style.color = `var(${v})`;
    return parse(getComputedStyle(probe).color);
  };
  const sky = read('--nf-color-scene-sky');
  const light = read('--nf-color-scene-glint');
  const ground = read('--nf-color-surface-fill');
  const ink = read('--nf-color-surface-on-fill');
  probe.remove();
  const dark = lum(ground) < 0.4;
  // near layers go toward the darkest of the mode: ink in light, the ground in dark
  const near = dark ? ground : ink;
  const farFrom: Rgb = dark ? (parse(mix(sky, ink, 0.12)) as Rgb) : sky;
  const layer = (t: number) => mix(farFrom, near, t);
  return {
    sky: [mix(sky, near, 0.06), mix(sky, ground, dark ? 0.4 : 0.6)],
    orb: mix(light, sky, 0.1),
    L: [0.08, 0.18, 0.3, 0.48, 0.7, 0.88].map(layer),
    water: [mix(sky, ground, 0.3), mix(sky, near, 0.12)],
    // trunks stop short of the ink: even the nearest stand in a thin mist
    T: [0.08, 0.18, 0.3, 0.44, 0.6].map(layer),
  };
}

function scene(kind: SceneKind, seed: number, P: ReturnType<typeof palette>): string {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const ridge = (base: number, amp: number, fill: string, trees: [number, number] | null) => {
    const p = [r() * 6, r() * 6, r() * 6];
    const f = [0.0018 + r() * 0.002, 0.006 + r() * 0.004, 0.016 + r() * 0.01];
    const pts: [number, number][] = [];
    for (let x = 0; x <= W; x += 16)
      pts.push([x, base - amp * (0.6 * Math.sin(x * f[0] + p[0]) + 0.32 * Math.abs(Math.sin(x * f[1] + p[1])) + 0.12 * Math.sin(x * f[2] + p[2]))]);
    let o = `<path d='M0 ${H} ${pts.map((q) => `L${q[0]} ${q[1].toFixed(1)}`).join(' ')} L${W} ${H}Z' fill='${fill}'/>`;
    if (trees)
      for (let x = -10; x < W; x += trees[0] * (0.5 + r())) {
        const y = pts[Math.max(0, Math.min(pts.length - 1, Math.round(x / 16)))][1];
        const h = trees[1] * (0.5 + r());
        const w = h * 0.26;
        o += `<path d='M${(x - w / 2).toFixed(1)} ${(y + 8).toFixed(1)} L${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w / 2).toFixed(1)} ${(y + 8).toFixed(1)}Z' fill='${fill}'/>`;
      }
    return o;
  };
  let g =
    `<defs><linearGradient id='sk' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${P.sky[0]}'/><stop offset='1' stop-color='${P.sky[1]}'/></linearGradient>` +
    `<linearGradient id='wa' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${P.water[0]}'/><stop offset='1' stop-color='${P.water[1]}'/></linearGradient>` +
    `<radialGradient id='orb'><stop offset='0' stop-color='${P.orb}' stop-opacity='.95'/><stop offset='.22' stop-color='${P.orb}' stop-opacity='.45'/><stop offset='1' stop-color='${P.orb}' stop-opacity='0'/></radialGradient>` +
    `<clipPath id='low'><rect y='600' width='${W}' height='400'/></clipPath></defs>` +
    `<rect width='${W}' height='${H}' fill='url(#sk)'/><circle cx='${W * 0.27}' cy='${H * 0.2}' r='300' fill='url(#orb)'/>`;
  if (kind === 'ridges') for (let i = 0; i < 6; i++) g += ridge(360 + i * 112, 95 - i * 7, P.L[i], i >= 4 ? [26, i === 5 ? 150 : 80] : null);
  if (kind === 'lake') {
    let far = '';
    for (let i = 0; i < 3; i++) far += ridge(430 + i * 60, 70 - i * 12, P.L[i + 1], i === 2 ? [22, 40] : null);
    g += `${far}<rect y='600' width='${W}' height='400' fill='url(#wa)'/><g clip-path='url(#low)' opacity='.32'><g transform='translate(0 1200) scale(1 -1)'>${far}</g></g>`;
    for (let i = 0; i < 46; i++) {
      const y = 610 + r() * 380;
      g += `<rect x='${(r() * W).toFixed(0)}' y='${y.toFixed(0)}' width='${(40 + (r() * 260 * (y - 600)) / 400).toFixed(0)}' height='2' fill='${P.orb}' opacity='${(0.12 + r() * 0.25).toFixed(2)}'/>`;
    }
    const ix = W * (0.55 + r() * 0.15);
    g += `<ellipse cx='${ix}' cy='640' rx='170' ry='16' fill='${P.L[5]}'/>`;
    for (let i = 0; i < 9; i++) {
      const x = ix - 130 + i * 30 + r() * 14;
      const h = 50 + r() * 70;
      const w = h * 0.28;
      g += `<path d='M${x - w / 2} 644 L${x} ${640 - h} L${x + w / 2} 644Z' fill='${P.L[5]}'/>`;
    }
  }
  if (kind === 'forest') {
    // depth: far trunks blur more and sink into the mist. Each trunk tapers toward the top, flares at the root and is round
    // (lit on the side of the light); the top darkens under the canopy, the foot melts into the ground mist
    const BLUR = [7, 5, 3.2, 1.8, 0.9];
    g +=
      `<defs><linearGradient id='cs' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${P.T[4]}' stop-opacity='.7'/>` +
      `<stop offset='.4' stop-color='${P.T[4]}' stop-opacity='0'/></linearGradient>` +
      `<filter id='cb' x='-10%' y='-50%' width='120%' height='200%'><feGaussianBlur stdDeviation='40'/></filter></defs>` +
      `<rect y='760' width='${W}' height='240' fill='${P.L[2]}'/>`;
    for (let j = 0; j < 5; j++) {
      const n = Math.round(16 - j * 2.4);
      const w0 = 10 + j * 13;
      g +=
        `<defs><filter id='fb${j}' x='-30%' y='-5%' width='160%' height='110%'><feGaussianBlur stdDeviation='${BLUR[j]}'/></filter>` +
        `<linearGradient id='tr${j}' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='${mixRgb(P.T[j], P.sky[1], 0.45)}'/>` +
        `<stop offset='.3' stop-color='${mixRgb(P.T[j], P.sky[1], 0.2)}'/><stop offset='.7' stop-color='${P.T[j]}'/><stop offset='1' stop-color='${mixRgb(P.T[j], P.sky[1], 0.15)}'/></linearGradient>` +
        `<linearGradient id='gm${j}' x1='0' y1='0' x2='0' y2='1'><stop offset='.5' stop-color='${P.sky[1]}' stop-opacity='0'/>` +
        `<stop offset='.92' stop-color='${P.sky[1]}' stop-opacity='${(0.72 - j * 0.08).toFixed(2)}'/></linearGradient></defs><g filter='url(#fb${j})'>`;
      for (let k = 0; k < n; k++) {
        const x = r() * W;
        const bw = w0 * (0.7 + r() * 0.6);
        const tw = bw * 0.36;
        const b = 780 + j * 50;
        const f = (v: number) => v.toFixed(0);
        const d =
          `M${f(x - bw / 2)} ${b} Q${f(x - bw * 0.27)} ${b - 50} ${f(x - bw * 0.3)} ${b - 150} L${f(x - tw / 2)} -10 ` +
          `L${f(x + tw / 2)} -10 L${f(x + bw * 0.3)} ${b - 150} Q${f(x + bw * 0.27)} ${b - 50} ${f(x + bw / 2)} ${b}Z`;
        g += `<path d='${d}' fill='url(#tr${j})'/><path d='${d}' fill='url(#cs)'/>`;
      }
      g += `</g><rect width='${W}' height='${H}' fill='url(#gm${j})'/>`;
      g += `<rect width='${W}' height='${H}' fill='${P.sky[1]}' opacity='${j < 4 ? 0.26 : 0.1}'/>`;
    }
    // the canopy: a soft dark band of leaves at the top, open where the light comes in
    let leaves = '';
    for (let i = 0; i < 14; i++) {
      const x = (i / 13) * W + (r() - 0.5) * 120;
      if (x > W * 0.22 && x < W * 0.42) continue;
      leaves += `<ellipse cx='${x.toFixed(0)}' cy='${(-30 + r() * 60).toFixed(0)}' rx='${(110 + r() * 90).toFixed(0)}' ry='${(60 + r() * 50).toFixed(0)}'/>`;
    }
    // dark: the band would show its 8-bit steps as contours on the near-black sky; the trunk tops darken alone
    if (lum(parse(P.sky[0])) >= 0.4) g += `<g fill='${P.T[4]}' opacity='.45' filter='url(#cb)'>${leaves}</g>`;
  }
  if (kind === 'window') {
    // a view through a fogged window: far hills and a few lights, a branch outside (out of focus), the frame's shadow
    g += ridge(560, 60, P.L[1], null) + ridge(660, 50, P.L[2], [24, 50]);
    g += `<rect y='700' width='${W}' height='300' fill='${P.L[2]}'/>`;
    let lights = '';
    for (let i = 0; i < 7; i++) {
      const x = W * (0.48 + r() * 0.42);
      const y = 640 + r() * 90;
      lights += `<circle cx='${x.toFixed(0)}' cy='${y.toFixed(0)}' r='${(26 + r() * 22).toFixed(0)}' fill='url(#orb)' opacity='.8'/>` +
        `<circle cx='${x.toFixed(0)}' cy='${y.toFixed(0)}' r='4' fill='${P.orb}'/>`;
    }
    g += lights;
    // a branch from the upper right, blurred (outside the glass)
    let br = `<path d='M${W + 20} 120 C 1300 170 1160 150 980 250' stroke-width='22'/>`;
    br += `<path d='M1230 160 C 1180 90 1120 70 1040 60' stroke-width='12'/><path d='M1120 205 C 1060 260 1000 300 920 330' stroke-width='10'/>`;
    br += `<path d='M1040 225 C 1000 190 960 180 900 185' stroke-width='7'/><path d='M${W + 20} 320 C 1480 330 1420 360 1360 410' stroke-width='14'/>`;
    g += `<defs><filter id='wb' x='-20%' y='-20%' width='140%' height='140%'><feGaussianBlur stdDeviation='5'/></filter>` +
      `<filter id='fs' x='-20%' y='-20%' width='140%' height='140%'><feGaussianBlur stdDeviation='10'/></filter>` +
      `<radialGradient id='vg' cx='.5' cy='.5' r='.75'><stop offset='.6' stop-color='${P.L[5]}' stop-opacity='0'/><stop offset='1' stop-color='${P.L[5]}' stop-opacity='.5'/></radialGradient></defs>`;
    g += `<g fill='none' stroke='${P.L[4]}' stroke-linecap='round' filter='url(#wb)' opacity='.85'>${br}</g>`;
    // the window frame's shadow: a cross of bars, soft-edged, and the frame's dim edge
    g += `<g fill='${P.L[5]}' opacity='.5' filter='url(#fs)'><rect x='${W * 0.6}' y='-20' width='30' height='${H + 40}'/><rect x='-20' y='${H * 0.4}' width='${W + 40}' height='24'/></g>`;
    g += `<rect width='${W}' height='${H}' fill='url(#vg)'/>`;
  }
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}' preserveAspectRatio='xMidYMid slice'>${g}</svg>`,
  )}`;
}

/** A placeholder scene (data URL) in the colors of the theme at `ref`; redrawn when the theme or mode changes. */
export function useMistScene(ref: RefObject<Element | null>, kind: SceneKind, seed: number): string | undefined {
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const paint = () => setSrc(scene(kind, seed, palette(el)));
    paint();
    const mo = new MutationObserver(paint);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-theme'] });
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', paint);
    return () => {
      mo.disconnect();
      mq.removeEventListener('change', paint);
    };
  }, [ref, kind, seed]);
  return src;
}

/* ---------- samples ---------- */

/** Replays a one-time sample (remounts it). Motion stopped (reduced motion / the page's pause): the clear form only, no button. */
function Replay({ children, label }: { children: (key: number) => ReactNode; label: string }) {
  const [n, setN] = useState(0);
  const still = useMotionStill();
  return (
    <div className="doc-mist-replay">
      {children(n)}
      {!still && (
        <Button size="s" variant="secondary" onClick={() => setN((v) => v + 1)}>
          もう一度<span className="site-visually-hidden">：{label}</span>
        </Button>
      )}
    </div>
  );
}

/** Text that clears once (Kiribare), with a replay. */
export function KiribareSample({ text = '霧が晴れて、輪郭が戻る' }: { text?: string }) {
  return (
    <Replay label="一度だけ晴れる文">
      {(k) => (
        <div key={k} className="doc-mist-text" data-size="l" data-align="start">
          <Kiribare text={text} style={{ margin: 0 }} />
        </div>
      )}
    </Replay>
  );
}

export function AsamoyaSample() {
  return (
    <p className="doc-mist-text" data-size="xl">
      <Asamoya>
        Morning
        <br />
        mist
      </Asamoya>
    </p>
  );
}

export function NijimiSample() {
  return (
    <p className="doc-mist-text" data-size="xl">
      <Nijimi>光が滲む</Nijimi>
    </p>
  );
}

const imageSamples: Record<ImageEffectName, { kind: SceneKind; seed: number; alt: string }> = {
  kiribare: { kind: 'lake', seed: 11, alt: '霧の晴れた湖と山（仮の図）' },
  // decorative images only (cleared by pointer alone)
  kumorigarasu: { kind: 'window', seed: 3, alt: '' },
  togasumi: { kind: 'ridges', seed: 21, alt: '霞む山並み（仮の図）' },
  kobo: { kind: 'forest', seed: 5, alt: '霧の森（仮の図）' },
};

/** Kirie (a Media with a material effect) over a placeholder scene. */
export function KirieSample({ effect }: { effect: ImageEffectName }) {
  const ref = useRef<HTMLDivElement>(null);
  const { kind, seed, alt } = imageSamples[effect];
  const src = useMistScene(ref, kind, seed);
  const still = useMotionStill();
  // motion stopped: no fog, so nothing to trace
  const caption = effect === 'kumorigarasu' && !still ? '画像をなぞると晴れる。スマホは指で' : undefined;
  const media = (k?: number) => <Kirie key={k} src={src} alt={alt} ratio="16 / 10" effect={effect} caption={caption} loading="eager" />;
  return (
    <div ref={ref} className="doc-mist-media">
      {src && (effect === 'kiribare' ? <Replay label="霧晴れ（画像）">{media}</Replay> : media())}
    </div>
  );
}

/** The repository's photograph (a humpback whale under the surface, mountains far below), in grays. */
const PHOTO_ALT = '水面の下を泳ぐザトウクジラと、遠くの山並み';

/** Kirie over a photograph, in grays (Mist has no hue). */
export function PhotoKirieSample({ effect }: { effect: ImageEffectName }) {
  const media = (k?: number) => <Kirie key={k} src={oceanPhoto} alt={PHOTO_ALT} ratio="16 / 9" effect={effect} />;
  return <div className="doc-mist-media doc-mist-photo">{effect === 'kiribare' ? <Replay label="霧晴れ（写真）">{media}</Replay> : media()}</div>;
}

/** Hero mist, with or without a background scene. */
export function MistHeroSample({
  image = true,
  photo = false,
  title = '霧の中で、形が浮かぶ',
  lead = '霞と光が流れ、題が霧から晴れる。',
}: {
  image?: boolean;
  /** The background is the photograph (in grays) instead of the drawn scene. */
  photo?: boolean;
  title?: string;
  lead?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const src = useMistScene(ref, 'ridges', 7);
  return (
    <div ref={ref} className="doc-mist-hero">
      <Hero
        variant="mist"
        headingLevel={2}
        title={title}
        lead={lead}
        background={photo ? <img className="doc-mist-gray" src={oceanPhoto} alt="" /> : image && src ? <img src={src} alt="" /> : undefined}
        actions={<Button>はじめる</Button>}
      />
    </div>
  );
}

/** A decorative placeholder scene as an <img> (e.g. a Hero background), in the colors of the theme around it. */
export function MistSceneImage({ kind = 'ridges', seed = 7 }: { kind?: SceneKind; seed?: number }) {
  const ref = useRef<HTMLImageElement>(null);
  const src = useMistScene(ref, kind, seed);
  return <img ref={ref} src={src} alt="" />;
}

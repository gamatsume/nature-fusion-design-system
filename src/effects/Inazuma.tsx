import { useEffect, useRef } from 'react';
import { ambientTimer } from './ambientTimer';
import { defineEffect, defineParams, withDefaults, type EffectProps } from './params';
import { glowSprite, useParticleField, type FieldState } from './particleField';
import { pointerRipple } from './pointerRipple';
import './effects.css';

export const inazumaParams = defineParams({
  frequency: { type: 'range', min: 0.1, max: 1, step: 0.05, default: 0.35, label: '頻度' },
  intensity: { type: 'range', min: 0.2, max: 1, step: 0.05, default: 0.6, label: '明るさ' },
  branches: { type: 'range', min: 0, max: 1, step: 0.05, default: 0.5, label: '枝分かれ' },
  color: { type: 'role', options: ['primary', 'secondary', 'tertiary', 'effect-ember', 'on-surface'], default: 'primary', label: '色' },
  interaction: { type: 'boolean', default: true, label: 'ポインタの近くに落ちる' },
  motion: { type: 'motion', default: 'swell', label: '光の減衰' },
});
export type InazumaProps = EffectProps<typeof inazumaParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    inazuma: InazumaProps;
  }
}

type Path = { x: number; y: number }[];
interface Strike {
  t0: number;
  /** Cloud centre. */
  cx: number;
  cy: number;
  /** Lit cloud lumps: [dx, dy, r]. */
  lumps: [number, number, number][];
  /** Start times of the pulses (ms after t0). At most 2. */
  pulses: number[];
  bolt?: { main: Path; branches: Path[]; near: boolean };
}

/** Flash safety (WCAG 2.3.1): strikes ≥ this apart, ≤ 2 pulses each → ≤ 2 flashes in any second. */
const MIN_GAP_MS = 1400;
/** Strongest flash of the sky (alpha). Kept low: a small change of brightness. */
const SKY_ALPHA = 0.1;
const BOLT_ALPHA = 0.9;
/** Decay = motion duration × this. */
const DECAY_FACTOR = 0.9;
const ATTACK_MS = 30;

/** Shared by every Inazuma on the page: time of the last strike. */
const flashGate = { last: -Infinity };
/** Mean gap in demo previews (still ≥ MIN_GAP_MS, shared). */
const DEMO_MEAN_MS = 2600;
/** demo: strength of the last bolt's trace (static, no flash). */
const DEMO_TRACE = 0.18;

/** Sideways run per unit of fall along the light (--nf-light-angle; capped at 45°). */
const lean = (angle: number) => Math.tan(Math.max(-Math.PI / 4, Math.min(Math.PI / 4, angle)));

/** A strike; the bolt runs along the theme's light (`angle`, rad: + = from the upper left, down to the lower right). */
function makeStrike(w: number, h: number, pointer: { x: number; y: number } | undefined, branches: number, angle: number, t0 = performance.now()): Strike {
  const k = lean(angle);
  const cy = h * (0.06 + Math.random() * 0.18);
  // near: the cloud sits up the light from the pointer, so the bolt comes down along it
  const cx = pointer ? pointer.x - k * (pointer.y - cy) + (Math.random() - 0.5) * w * 0.1 : w * (0.1 + Math.random() * 0.8);
  const lumps = Array.from({ length: 5 }, () => [(Math.random() - 0.5) * w * 0.35, (Math.random() - 0.3) * h * 0.2, 60 + Math.random() * 140] as [number, number, number]);
  const pulses = Math.random() < 0.6 ? [0, 110 + Math.random() * 90] : [0];
  let bolt: Strike['bolt'];
  if (pointer) {
    const to = { x: pointer.x + (Math.random() - 0.5) * 90, y: Math.min(h, pointer.y + 10 + Math.random() * 50) };
    bolt = makeBolt({ x: cx, y: cy }, to, branches, true);
  } else if (Math.random() < 0.4) {
    // far away: a small bolt inside / under the clouds
    const y = h * (0.35 + Math.random() * 0.3);
    bolt = makeBolt({ x: cx, y: cy }, { x: cx + k * (y - cy) + (Math.random() - 0.5) * w * 0.08, y }, branches, false);
  }
  return { t0, cx, cy, lumps, pulses, bolt };
}

/** Jagged line by midpoint displacement. */
function jag(a: { x: number; y: number }, b: { x: number; y: number }, depth: number, rough: number): Path {
  let pts: Path = [a, b];
  let amp = Math.hypot(b.x - a.x, b.y - a.y) * rough;
  for (let d = 0; d < depth; d++) {
    const next: Path = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1];
      const q = pts[i];
      const nx = -(q.y - p.y);
      const ny = q.x - p.x;
      const n = Math.hypot(nx, ny) || 1;
      const off = (Math.random() - 0.5) * amp;
      next.push({ x: (p.x + q.x) / 2 + (nx / n) * off, y: (p.y + q.y) / 2 + (ny / n) * off }, q);
    }
    pts = next;
    amp *= 0.55;
  }
  return pts;
}

function makeBolt(from: { x: number; y: number }, to: { x: number; y: number }, branches: number, near: boolean) {
  const main = jag(from, to, 6, 0.22);
  const list: Path[] = [];
  const n = Math.round(branches * (near ? 5 : 3));
  for (let i = 0; i < n; i++) {
    const at = main[Math.floor((0.15 + Math.random() * 0.6) * main.length)];
    const len = Math.hypot(to.x - from.x, to.y - from.y) * (0.15 + Math.random() * 0.3);
    const dirX = to.x - from.x;
    const ang = Math.atan2(to.y - from.y, dirX) + (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.6);
    list.push(jag(at, { x: at.x + Math.cos(ang) * len, y: at.y + Math.sin(ang) * len }, 4, 0.3));
  }
  return { main, branches: list, near };
}

/**
 * 稲妻 (Inazuma): far in the clouds the sky lights now and then; near the pointer, a bolt runs down along --nf-light-angle.
 * Flashes are short and rare (≤ 2 per second, small change of brightness). Pressing calls one.
 * particleField (no particles) + ambientTimer + pointerFollow + pointerRipple. Decorative.
 */
export function Inazuma({ className, allowTouch, allowReducedMotion, demo, still, ...props }: InazumaProps) {
  const v = withDefaults(inazumaParams, props);
  const ref = useRef<HTMLDivElement>(null);
  const strikes = useRef<Strike[]>([]);
  const state = useRef<FieldState | null>(null);
  const stillStrike = useRef<(Strike & { key: string }) | null>(null);
  /** demo: the last bolt, left as a faint trace between strikes. */
  const trace = useRef<Strike | null>(null);

  const [enabled, field] = useParticleField<never>(ref, {
    count: 0,
    follow: v.interaction ? v.motion : false,
    allowTouch,
    allowReducedMotion,
    demo,
    still,
    create: () => undefined as never,
    update: () => true,
    draw: () => {},
    after: (ctx, f) => {
      state.current = f;
      // still: one bolt, drawn at a fixed moment (its peak); made again only when the size, branches or light change
      const key = `${Math.round(f.width)}x${Math.round(f.height)}|${v.branches}|${f.light.angle}`;
      if (f.still && stillStrike.current?.key !== key) {
        const s = makeStrike(f.width, f.height, { x: f.width * 0.7, y: f.height * 0.6 }, v.branches, f.light.angle, 0);
        s.pulses = [0];
        stillStrike.current = { ...s, key };
      }
      const now = f.still && stillStrike.current ? stillStrike.current.t0 + ATTACK_MS : performance.now();
      const decay = f.duration(v.motion) * DECAY_FACTOR;
      const env = (s: Strike, d: number) =>
        s.pulses.reduce((sum, p) => {
          const t = now - s.t0 - p;
          if (t < 0) return sum;
          return Math.max(sum, t < ATTACK_MS ? t / ATTACK_MS : Math.exp(-(t - ATTACK_MS) / d));
        }, 0);
      const color = f.color(v.color);
      const sky = glowSprite(color, 0);
      const list = f.still && stillStrike.current ? [stillStrike.current] : (strikes.current = strikes.current.filter((s) => now - s.t0 < s.pulses[s.pulses.length - 1] + decay * 7));
      if (demo) {
        const latest = [...list].reverse().find((s) => s.bolt);
        if (latest) trace.current = latest;
        // the trace is drawn below when its strike has gone; it never flashes (fixed, faint)
        if (trace.current && !list.includes(trace.current)) list.unshift(trace.current);
      }
      for (const s of list) {
        // the lit cloud
        const e = env(s, decay);
        if (e > 0.002) {
          const R = Math.max(f.width, f.height) * 0.5;
          ctx.globalAlpha = SKY_ALPHA * v.intensity * e * 0.5;
          ctx.drawImage(sky, s.cx - R, s.cy - R, R * 2, R * 2);
          for (const [dx, dy, r] of s.lumps) {
            // 5 lumps × 0.1 + 0.5: overlapping, still ≤ SKY_ALPHA
            ctx.globalAlpha = SKY_ALPHA * v.intensity * e * 0.1;
            ctx.drawImage(sky, s.cx + dx - r, s.cy + dy - r, r * 2, r * 2);
          }
        }
        // the bolt (fades a little slower: afterimage)
        if (s.bolt) {
          const b = demo && s === trace.current ? Math.max(env(s, decay * 1.8), DEMO_TRACE) : env(s, decay * 1.8);
          if (b < 0.002) continue;
          const alpha = BOLT_ALPHA * v.intensity * b * (s.bolt.near ? 1 : 0.5);
          ctx.strokeStyle = color;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';
          const stroke = (path: Path, width: number, a: number) => {
            ctx.globalAlpha = a;
            ctx.lineWidth = width;
            ctx.beginPath();
            path.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
            ctx.stroke();
          };
          const scale = s.bolt.near ? 1 : 0.6;
          stroke(s.bolt.main, 10 * scale, alpha * 0.16);
          for (const br of s.bolt.branches) stroke(br, 0.9 * scale, alpha * 0.55);
          stroke(s.bolt.main, 2.2 * scale, alpha);
        }
      }
      return !f.still && list.some((s) => s !== trace.current || now - s.t0 < s.pulses[s.pulses.length - 1] + decay * 7);
    },
  });

  const { frequency, branches, interaction } = v;
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || still) return;
    const strike = (at?: { x: number; y: number }) => {
      // one page-wide gate: every Inazuma together stays ≤ 2 flashes per second
      const now = performance.now();
      if (now - flashGate.last < MIN_GAP_MS) return;
      flashGate.last = now;
      const { width: w, height: h } = el.getBoundingClientRect();
      const f = state.current;
      strikes.current.push(makeStrike(w, h, at ?? (interaction && f?.pointer.active ? f.pointer : undefined), branches, f?.light.angle ?? 0));
      field.current?.wake();
    };
    let pressed: { x: number; y: number } | undefined;
    const timer = ambientTimer({
      mean: demo ? DEMO_MEAN_MS : 9000 - frequency * 6800,
      min: MIN_GAP_MS,
      onEvent: () => {
        strike(pressed);
        pressed = undefined;
      },
    });
    timer.start();
    // demo: a bolt right away, so a preview is never empty
    if (demo) timer.fire();
    // a press calls a strike there (still ≥ MIN_GAP_MS after the last one)
    const offPress = interaction
      ? pointerRipple(el, {
          allowTouch,
          allowReducedMotion,
          onRipple: (p) => {
            pressed = p;
            if (!timer.fire()) pressed = undefined;
          },
        })
      : undefined;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? timer.start() : timer.stop()));
    io.observe(el);
    return () => {
      timer.stop();
      offPress?.();
      io.disconnect();
    };
  }, [enabled, still, demo, frequency, branches, interaction, allowTouch, allowReducedMotion, field]);

  return (
    <div
      ref={ref}
      className={['nf-effect', 'nf-inazuma', className].filter(Boolean).join(' ')}
      data-enabled={enabled || undefined}
      aria-hidden="true"
    />
  );
}

export const inazuma = defineEffect({
  name: 'inazuma',
  title: 'Inazuma',
  nameJa: '稲妻',
  description: '遠くの雲間がときどき光り、ポインタの近くに稲光が走る。',
  component: Inazuma,
  params: inazumaParams,
  presets: [
    { id: 'enrai', label: '遠雷', values: { frequency: 0.2, intensity: 0.35, branches: 0.2, interaction: false } },
    { id: 'shunrai', label: '春雷', values: {} },
    { id: 'raiu', label: '雷雨', values: { frequency: 0.9, intensity: 0.65, branches: 0.9 } },
  ],
  contrast: (v) => [
    { role: v.color, alpha: SKY_ALPHA * v.intensity },
    { role: v.color, alpha: BOLT_ALPHA * v.intensity },
  ],
  theme: 'ocean',
  bestMode: 'dark',
  primitives: ['particleField', 'ambientTimer', 'pointerFollow', 'pointerRipple'],
});

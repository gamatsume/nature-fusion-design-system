import { defineParams, type ParamSpec, type ParamValues, type RangeParam, type RoleParam } from '@nf/effects';
import { coerce, type Value, type Values } from '../../state';
import { WHALE_LOOK, WHALE_SWIM } from './whale/whaleDefaults';

const range = (label: string, min: number, max: number, step: number, def: number, unit?: string): RangeParam => ({ type: 'range', label, min, max, step, default: def, unit });

/** Ocean roles for the tint (light roles only). */
export const tintRoles = ['primary', 'secondary', 'tertiary'] as const;
const tint: RoleParam<(typeof tintRoles)[number]> = { type: 'role', label: '色', options: tintRoles, default: 'primary' };

/** The 21 params (props of BubbleNetField). Order = panel order. */
export const params = defineParams({
  bubbleAmount: range('泡の量', 0, 3, 0.01, 1),
  bubbleSize: range('泡の大きさ', 0.4, 2, 0.01, 1),
  bubbleContrast: range('泡の大小の差', 0, 2, 0.01, 1),
  bubbleSpeed: range('泡の浮かぶ速さ', 0, 3, 0.01, 1),
  spin: range('背景の泡の輪の回転', 0, 4, 0.01, 1),
  cursorBubbles: range('軌跡から生まれる泡', 0, 3, 0.01, 1),
  light: range('光の強さ', 0, 2, 0.01, 1.2),
  rays: range('光の筋', 0, 2, 0.01, 0.37),
  shimmer: range('光の揺らぎ', 0, 2, 0.01, 1.86),
  windowSize: range('光の円の大きさ', 0.6, 1.5, 0.01, 0.67),
  surface: range('水面の模様', 0, 2, 0.01, 0.13),
  motes: range('漂う微粒子', 0, 3, 0.01, 0.33),
  depthM: range('水深', 1, 40, 0.5, 8, 'm'),
  whale: range('クジラの濃さ', 0, 1.5, 0.01, 1),
  grain: range('フィルムの粒', 0, 2, 0.01, 1),
  contrast: range('コントラスト', 0.6, 1.8, 0.01, 1),
  saturation: range('色の強さ', 0, 1, 0.01, 0),
  tint,
  centerX: range('光源の位置（横）', -0.6, 0.6, 0.01, 0),
  vignette: range('周辺減光', 0, 2.5, 0.01, 1),
  speed: range('全体の速さ', 0, 2, 0.01, 1),
});
export type ParamKey = keyof typeof params;
export type BubbleNetValues = ParamValues<typeof params>;

/** Shown above 詳細. */
export const frontKeys: readonly ParamKey[] = ['bubbleAmount', 'light', 'rays', 'saturation', 'tint'];
/** 詳細: the original's groups. */
export const groups: { title: string; keys: readonly ParamKey[] }[] = [
  { title: '泡', keys: ['bubbleSize', 'bubbleContrast', 'bubbleSpeed', 'spin', 'cursorBubbles'] },
  { title: '水深と太陽', keys: ['depthM'] },
  { title: '光', keys: ['shimmer', 'windowSize', 'surface', 'motes'] },
  { title: '色', keys: ['grain', 'contrast'] },
  { title: 'クジラ', keys: ['whale'] },
  { title: '構図', keys: ['centerX', 'vignette'] },
  { title: '動き', keys: ['speed'] },
];

/** The original's presets (標準・静か・華やか・KV用), in the shape of an effect's presets. 標準 = the original's defaults (black and white). */
export const presets: { id: string; label: string; values: Partial<Values> }[] = [
  { id: 'hyojun', label: '標準', values: {} },
  { id: 'shizuka', label: '静か', values: { grain: 0.8, bubbleAmount: 0.55, bubbleSpeed: 0.6, spin: 0.5, light: 0.85, rays: 0.6, motes: 0.6, contrast: 1.1, speed: 0.6, vignette: 1.2 } },
  { id: 'hanayaka', label: '華やか', values: { bubbleAmount: 1.6, bubbleContrast: 1.4, bubbleSpeed: 1.3, spin: 1.4, light: 1.1, rays: 1.5, motes: 1.8, vignette: 0.8 } },
  { id: 'kv', label: 'KV用', values: { centerX: 0.3, grain: 1.1, bubbleAmount: 1.15, contrast: 1.15, vignette: 1.35, speed: 0.5 } },
];

export const defaults = (): Values => Object.fromEntries(Object.entries(params).map(([k, p]) => [k, p.default]));

/** Defaults + the given values, each checked against its spec. */
export function resolve(values: Partial<Values>): Values {
  const out = defaults();
  for (const [k, spec] of Object.entries(params) as [ParamKey, ParamSpec][]) {
    const v: Value | undefined = coerce(spec, values[k]);
    if (v !== undefined) out[k] = v;
  }
  return out;
}

export function matchingPreset(values: Values) {
  return presets.find((p) => {
    const full = resolve(p.values);
    return Object.keys(params).every((k) => full[k] === values[k]);
  });
}

/** The original's other params, fixed at its defaults. */
export const fixed = {
  grainSize: 3.2,
  halation: 1,
  bubbleRhythm: 3.5,
  netWhales: 2,
  netRadius: 0.55,
  netDepth: 1.5,
  netSpin: 1,
  ambient: 0,
  spiral: 1,
  centerY: 0,
  damping: 0.984,
  shimmerSpeed: 1,
  driftAmount: 1,
  driftSpeed: 1,
  sunCore: 1,
  whale2: 1,
  whale3: 1,
  whale3Height: 1.6,
  whaleLength: WHALE_SWIM.length,
  whaleSpeed: WHALE_SWIM.speed,
  whaleF8w: WHALE_SWIM.f8w!,
  whaleF8h: WHALE_SWIM.f8h!,
  whaleF8d: WHALE_SWIM.f8d!,
  whalePersp: WHALE_LOOK.persp,
  whaleLine: WHALE_LOOK.line,
  whalePoint: WHALE_LOOK.point,
  whalePointSize: WHALE_LOOK.pointSize,
  whaleBack: WHALE_LOOK.backLine,
  whaleFog: WHALE_LOOK.fog,
};
/** Sun position (the drag moves it). */
export const SUN_DEFAULT = { sunElev: 90, sunAzim: 135 };

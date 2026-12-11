import type { ComponentType } from 'react';
import type { ThemeEffectName } from '../themes/defineTheme';
import type { Mode, MotionName, ThemeName } from '../tokens';

/** Color roles an effect may draw with → semantic CSS variable. Effects never take raw colors or status colors. */
export const effectColorRoles = {
  primary: '--nf-color-primary-fill',
  secondary: '--nf-color-secondary-fill',
  tertiary: '--nf-color-tertiary-fill',
  'primary-container': '--nf-color-primary-container-fill',
  'tertiary-container': '--nf-color-tertiary-container-fill',
  // decoration only (never status colors: error / warning / success)
  'effect-blossom': '--nf-color-effect-blossom',
  'effect-ember': '--nf-color-effect-ember',
  'effect-sunlight': '--nf-color-effect-sunlight',
  'effect-veil': '--nf-color-effect-veil',
  // the light and its brightest point (material effects: Kobo, Kumorigarasu)
  'scene-light': '--nf-color-scene-light',
  'scene-glint': '--nf-color-scene-glint',
  surface: '--nf-color-surface-fill',
  'on-surface': '--nf-color-surface-on-fill',
  'on-surface-variant': '--nf-color-on-surface-variant',
  'inverse-primary': '--nf-color-inverse-primary',
  outline: '--nf-color-outline',
} as const;
export type EffectColorRole = keyof typeof effectColorRoles;

/** The theme's light, read from the Light tokens at the element. */
export interface EffectLight {
  /** Direction (rad): rotation from the top of the screen toward the left (azimuth), negative = toward the right. */
  angle: number;
  /** 0–1. */
  intensity: number;
}
const DEFAULT_LIGHT: EffectLight = { angle: 0, intensity: 1 };

/** --nf-light-angle / --nf-light-intensity at `element` (follows theme and mode). */
export function readLight(element: Element): EffectLight {
  if (typeof getComputedStyle === 'undefined') return DEFAULT_LIGHT;
  const css = getComputedStyle(element);
  const a = css.getPropertyValue('--nf-light-angle').trim();
  const deg = parseFloat(a);
  const angle = Number.isFinite(deg) ? (a.endsWith('rad') ? deg : (deg * Math.PI) / 180) : DEFAULT_LIGHT.angle;
  const i = parseFloat(css.getPropertyValue('--nf-light-intensity'));
  return { angle, intensity: Number.isFinite(i) ? Math.min(1, Math.max(0, i)) : DEFAULT_LIGHT.intensity };
}

/** Brightness of an effect's light by the theme's light intensity: 0.7 (intensity 0) – 1 (intensity 1). Same as --nf-effect-light in effects.css. */
export const lightGain = (light: EffectLight) => 0.7 + 0.3 * light.intensity;

export const motionNames = ['shimmer', 'surface', 'swell', 'settle', 'current'] as const satisfies readonly MotionName[];

export interface RangeParam {
  type: 'range';
  min: number;
  max: number;
  step: number;
  default: number;
  label: string;
  /** Shown after the value (e.g. "°", "s"). */
  unit?: string;
}
export interface RoleParam<R extends EffectColorRole = EffectColorRole> {
  type: 'role';
  options: readonly R[];
  default: R;
  label: string;
}
export interface MotionParam {
  type: 'motion';
  default: MotionName;
  label: string;
}
export interface BooleanParam {
  type: 'boolean';
  default: boolean;
  label: string;
}
export type ParamSpec = RangeParam | RoleParam | MotionParam | BooleanParam;
export type ParamSchema = Record<string, ParamSpec>;

type ValueOf<P> = P extends RangeParam
  ? number
  : P extends RoleParam<infer R>
    ? R
    : P extends MotionParam
      ? MotionName
      : P extends BooleanParam
        ? boolean
        : never;
/** Prop values of a schema: { density: number; color: 'primary' | …; … }. */
export type ParamValues<S extends ParamSchema> = { -readonly [K in keyof S]: ValueOf<S[K]> };

/** Props every named effect takes besides its params. */
export interface EffectBaseProps {
  className?: string;
  /** Runs on touch devices too; a drag counts as the pointer. Default false (set by the playground, the docs' samples and scenes kept running, e.g. the Footer's stage). */
  allowTouch?: boolean;
  /** Runs under prefers-reduced-motion. Default false (playground: only after an explicit opt-in). The page's motion pause still stops it. */
  allowReducedMotion?: boolean;
  /** A virtual pointer drifts over it; the real pointer is ignored (previews). Default false. */
  demo?: boolean;
  /** One still frame, no motion (previews; shown under reduced motion too). Default false. */
  still?: boolean;
}
export type EffectProps<S extends ParamSchema> = Partial<ParamValues<S>> & EffectBaseProps;

/** Keeps literal types (option lists, defaults) of a schema. */
export function defineParams<const S extends ParamSchema>(schema: S): S {
  return schema;
}

/** Default value of every param. */
export function paramDefaults<S extends ParamSchema>(schema: S): ParamValues<S> {
  return Object.fromEntries(Object.entries(schema).map(([k, p]) => [k, p.default])) as ParamValues<S>;
}

/** Props with defaults filled in. */
export function withDefaults<S extends ParamSchema>(schema: S, props: Partial<ParamValues<S>>): ParamValues<S> {
  const out = paramDefaults(schema) as Record<string, unknown>;
  for (const k of Object.keys(schema)) {
    const v = (props as Record<string, unknown>)[k];
    if (v !== undefined) out[k] = v;
  }
  return out as ParamValues<S>;
}

/** One layer of color over the background at its strongest (for the contrast of text on top). */
export interface ContrastLayer {
  role: EffectColorRole;
  alpha: number;
}

export interface EffectPreset<S extends ParamSchema> {
  /** Kebab-case id (URL, code). */
  id: string;
  label: string;
  values: Partial<ParamValues<S>>;
}

export interface EffectDefinition<S extends ParamSchema = ParamSchema> {
  /** Registry key (a name in ThemeEffects). */
  name: ThemeEffectName;
  /** Component name. */
  title: string;
  /** Japanese name. */
  nameJa: string;
  /** One line. */
  description: string;
  component: ComponentType<EffectProps<S>>;
  params: S;
  presets: readonly EffectPreset<S>[];
  /** Strongest layers drawn over the background: [{ role, alpha }], bottom first. Points of radius < 3px are not counted. */
  contrast: (values: ParamValues<S>, mode: Mode) => readonly ContrastLayer[];
  /** Theme it suits (playground background). */
  theme?: ThemeName;
  /** Mode it is made for (light shows little of a glow). Omit = both. */
  bestMode?: Mode;
  /** Backdrop of its preview card (gallery). Omit = from bestMode / theme. */
  gallery?: { theme: ThemeName; mode: Mode };
  /** Primitives it is built on. */
  primitives: readonly string[];
}

/** Effect metadata for the catalog (playground, docs). */
export function defineEffect<S extends ParamSchema>(definition: EffectDefinition<S>): EffectDefinition<S> {
  return definition;
}

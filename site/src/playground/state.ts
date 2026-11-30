import { effectCatalog, getEffectDefinition, motionNames, type EffectDefinition, type ParamSchema, type ParamSpec } from '@nf/effects';
import type { Mode, ThemeName } from '@nf/tokens';

export type Value = number | string | boolean;
export type Values = Record<string, Value>;
export interface Slot {
  effect: string;
  values: Values;
}

export const backdrops = {
  'base-light': { label: 'Base light', theme: 'base', mode: 'light' },
  'base-dark': { label: 'Base dark', theme: 'base', mode: 'dark' },
  ocean: { label: 'Ocean', theme: 'ocean', mode: 'dark' },
} as const satisfies Record<string, { label: string; theme: ThemeName; mode: Mode }>;
export type Backdrop = keyof typeof backdrops;

/** Surface → background and text variables. */
export const surfaces = {
  surface: { label: 'Surface', bg: '--nf-color-surface-fill' },
  container: { label: 'Container', bg: '--nf-color-surface-container-fill' },
  hero: { label: 'Hero 風', bg: '--nf-color-surface-container-low-fill' },
} as const;
export type Surface = keyof typeof surfaces;

export const HEADING_VAR = '--nf-color-surface-on-fill';
export const BODY_VAR = '--nf-color-on-surface-variant';
export const MAX_PANES = 4;

export interface State {
  slots: Slot[];
  backdrop: Backdrop;
  surface: Surface;
}

export type Def = EffectDefinition<ParamSchema>;
export const catalog = effectCatalog as readonly unknown[] as readonly Def[];
export const defOf = (name: string): Def => getEffectDefinition(name) ?? catalog[0];
/** Own keys of a dictionary only (URL values must not reach the prototype). */
const own = <T extends object>(dict: T, key: string): key is Extract<keyof T, string> => Object.hasOwn(dict, key);

export const defaultsOf = (def: Def): Values => Object.fromEntries(Object.entries(def.params).map(([k, p]) => [k, p.default]));

/** Value checked against its spec (undefined when invalid). */
export function coerce(spec: ParamSpec, raw: unknown): Value | undefined {
  switch (spec.type) {
    case 'range': {
      const n = typeof raw === 'number' ? raw : parseFloat(String(raw));
      if (!Number.isFinite(n)) return undefined;
      const stepped = Math.round((Math.min(spec.max, Math.max(spec.min, n)) - spec.min) / spec.step) * spec.step + spec.min;
      return Number(stepped.toFixed(4));
    }
    case 'role':
      return (spec.options as readonly string[]).includes(String(raw)) ? String(raw) : undefined;
    case 'motion':
      return (motionNames as readonly string[]).includes(String(raw)) ? String(raw) : undefined;
    case 'boolean':
      return raw === true || raw === 'true' ? true : raw === false || raw === 'false' ? false : undefined;
  }
}

/** Defaults + preset/partial values, all checked. */
export function resolve(def: Def, values: Partial<Values>): Values {
  const out = defaultsOf(def);
  for (const [k, spec] of Object.entries(def.params)) {
    const v = coerce(spec, values[k]);
    if (v !== undefined) out[k] = v;
  }
  return out;
}

/** Values that differ from the defaults. */
export function changed(def: Def, values: Values): [string, Value][] {
  return Object.entries(def.params)
    .filter(([k, p]) => values[k] !== undefined && values[k] !== p.default)
    .map(([k]) => [k, values[k]]);
}

/** Preset whose values match, if any. */
export function matchingPreset(def: Def, values: Values) {
  return def.presets.find((p) => {
    const full = resolve(def, p.values as Partial<Values>);
    return Object.keys(def.params).every((k) => full[k] === values[k]);
  });
}

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

/** Between two presets (or the defaults), with a little jitter on the ranges. */
export function randomValues(def: Def): Values {
  const sets = [resolve(def, {}), ...def.presets.map((p) => resolve(def, p.values as Partial<Values>))];
  const a = pick(sets);
  const b = pick(sets.length > 1 ? sets.filter((x) => x !== a) : sets);
  const t = Math.random();
  return Object.fromEntries(
    Object.entries(def.params).map(([k, p]) => {
      if (p.type !== 'range') return [k, pick([a[k], b[k]])];
      const jitter = (Math.random() - 0.5) * 0.16 * (p.max - p.min);
      return [k, coerce(p, Number(a[k]) + (Number(b[k]) - Number(a[k])) * t + jitter)!];
    }),
  );
}

/** A new compare pane: an effect not on the stage yet, else a random one with random values. */
export function nextSlot(slots: readonly Slot[]): Slot {
  const unused = catalog.find((d) => !slots.some((s) => s.effect === d.name));
  if (unused) return { effect: unused.name, values: resolve(unused, {}) };
  const d = pick(catalog);
  return { effect: d.name, values: randomValues(d) };
}

/* ---------- URL: ?bg=ocean&on=hero&e0=yuki&e0.density=0.6&e1=shigure ---------- */

export const initialState: State = { slots: [{ effect: 'yuki', values: resolve(defOf('yuki'), {}) }], backdrop: 'base-dark', surface: 'hero' };

export function fromSearch(search: URLSearchParams): State {
  const slots: Slot[] = [];
  for (let i = 0; i < MAX_PANES; i++) {
    const name = search.get(`e${i}`);
    if (!name) break;
    const def = getEffectDefinition(name);
    if (!def) break;
    const raw: Partial<Values> = {};
    for (const k of Object.keys(def.params)) {
      const v = search.get(`e${i}.${k}`);
      if (v !== null) raw[k] = v;
    }
    slots.push({ effect: def.name, values: resolve(def, raw) });
  }
  const bg = search.get('bg');
  const on = search.get('on');
  return {
    slots: slots.length ? slots : initialState.slots,
    // own keys only: ?bg=toString / __proto__ must not match
    // no bg in the URL: the backdrop the first effect is made for
    backdrop: bg && own(backdrops, bg) ? bg : slots.length ? bestBackdrop(getEffectDefinition(slots[0].effect)!, initialState.backdrop) : initialState.backdrop,
    surface: on && own(surfaces, on) ? on : initialState.surface,
  };
}

/** Backdrop for an effect's bestMode; the current one when it already fits (or the effect suits both). */
export function bestBackdrop(def: { bestMode?: Mode; theme?: ThemeName }, current: Backdrop): Backdrop {
  if (!def.bestMode || backdrops[current].mode === def.bestMode) return current;
  if (def.bestMode === 'light') return 'base-light';
  return def.theme === 'ocean' ? 'ocean' : 'base-dark';
}

export function toSearch(state: State): URLSearchParams {
  const s = new URLSearchParams();
  state.slots.forEach((slot, i) => {
    s.set(`e${i}`, slot.effect);
    for (const [k, v] of changed(defOf(slot.effect), slot.values)) s.set(`e${i}.${k}`, String(v));
  });
  s.set('bg', state.backdrop);
  s.set('on', state.surface);
  return s;
}

/** JSX for a slot: only values that differ from the defaults. */
export function toJsx(slot: Slot): string {
  const def = defOf(slot.effect);
  const props = changed(def, slot.values).map(([k, v]) => (typeof v === 'string' ? `${k}="${v}"` : typeof v === 'boolean' ? (v ? k : `${k}={false}`) : `${k}={${v}}`));
  return `<${def.title}${props.length ? ' ' + props.join(' ') : ''} />`;
}

import { effectCatalog, effectColorRoles, getEffectDefinition, motionNames, type EffectColorRole, type EffectDefinition, type ParamSchema, type ParamSpec } from '@nf/effects';
import { themeDefinitions } from '@nf/themes';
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

/** First load: the Base Theme's own Effect (its default), on the backdrop that Effect is made for. */
const START = themeDefinitions.base.effect ?? 'komorebi';
export const initialState: State = {
  slots: [{ effect: START, values: resolve(defOf(START), {}) }],
  backdrop: bestBackdrop(defOf(START), 'base-light'),
  surface: 'hero',
};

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

/* ---------- export: CSS variables · W3C Design Tokens JSON · preset JSON (and reading them back) ---------- */

export type ExportFormat = 'css' | 'tokens' | 'preset';
export const exportFormats: { id: ExportFormat; label: string; file: string; mime: string }[] = [
  { id: 'css', label: 'CSS 変数', file: 'nf-effects.css', mime: 'text/css' },
  { id: 'tokens', label: 'Tokens JSON', file: 'nf-effects.tokens.json', mime: 'application/json' },
  { id: 'preset', label: 'プリセット', file: 'nf-effect-preset.json', mime: 'application/json' },
];

const COLOR_VAR = '--nf-color-';
/** Role → semantic CSS variable. */
const roleVar = (role: string) => effectColorRoles[role as EffectColorRole];
/** Role → token reference in tokens/semantic/color.json: --nf-color-primary-fill → {color.primary.fill}. */
function roleRef(role: string): string {
  const name = roleVar(role).slice(COLOR_VAR.length);
  const path = name.endsWith('-on-fill') ? `${name.slice(0, -8)}.on-fill` : name.endsWith('-fill') ? `${name.slice(0, -5)}.fill` : name;
  return `{color.${path}}`;
}
/** var(--nf-color-…) / {color.…} / role name → role. */
function roleFrom(raw: string): string | undefined {
  const s = raw.trim().replace(/^var\(\s*(.*?)\s*\)$/, '$1');
  return (Object.keys(effectColorRoles) as EffectColorRole[]).find((r) => r === s || roleVar(r) === s || roleRef(r) === s);
}

/** Key of each slot: the effect name, with -2, -3 … when the same effect is on the stage again. */
function slotKeys(slots: readonly Slot[]): string[] {
  const seen: Record<string, number> = {};
  return slots.map((s) => {
    seen[s.effect] = (seen[s.effect] ?? 0) + 1;
    return seen[s.effect] > 1 ? `${s.effect}-${seen[s.effect]}` : s.effect;
  });
}

export function toCss(state: State): string {
  const keys = slotKeys(state.slots);
  const lines = state.slots.flatMap((slot, i) => {
    const def = defOf(slot.effect);
    return Object.entries(def.params).map(([k, spec]) => {
      const v = slot.values[k];
      return `  --nf-effect-${keys[i]}-${k}: ${spec.type === 'role' ? `var(${roleVar(String(v))})` : String(v)};`;
    });
  });
  return `:root {\n  --nf-effect-backdrop: ${state.backdrop};\n  --nf-effect-surface: ${state.surface};\n${lines.join('\n')}\n}\n`;
}

export function toTokens(state: State): string {
  const keys = slotKeys(state.slots);
  const effect: Record<string, Record<string, unknown>> = {};
  state.slots.forEach((slot, i) => {
    const def = defOf(slot.effect);
    effect[keys[i]] = Object.fromEntries(
      Object.entries(def.params).map(([k, spec]) => {
        const v = slot.values[k];
        const base = { $description: spec.label };
        if (spec.type === 'range') return [k, { $type: 'number', $value: v, ...base }];
        if (spec.type === 'role') return [k, { $type: 'color', $value: roleRef(String(v)), ...base }];
        // no W3C type for these: the value and its kind under $extensions
        if (spec.type === 'motion') return [k, { $value: `{motion.${v}}`, ...base, $extensions: { 'nf.playground': { type: 'motion' } } }];
        return [k, { $value: v, ...base, $extensions: { 'nf.playground': { type: 'boolean' } } }];
      }),
    );
  });
  const out = { $description: 'Nature Fusion effect values (Playground)', $extensions: { 'nf.playground': { backdrop: state.backdrop, surface: state.surface } }, effect };
  return `${JSON.stringify(out, null, 2)}\n`;
}

/** Props of each effect that differ from its defaults (what the component needs). */
export function toPreset(state: State): string {
  const out = {
    backdrop: state.backdrop,
    surface: state.surface,
    slots: state.slots.map((s) => ({ effect: s.effect, props: Object.fromEntries(changed(defOf(s.effect), s.values)) })),
  };
  return `${JSON.stringify(out, null, 2)}\n`;
}

export const exporters: Record<ExportFormat, (state: State) => string> = { css: toCss, tokens: toTokens, preset: toPreset };

/** `notes`: what the load did not take as typed (clamped values, ignored names), one line each. */
export type Imported = { state: State; notes: string[] } | { error: string };

const slotFrom = (name: string, raw: Record<string, unknown>, notes: string[]): { slot: Slot } | { error: string } => {
  const def = getEffectDefinition(name);
  if (!def) return { error: `Effect「${name}」は使えない` };
  const given: Partial<Values> = {};
  for (const [k, spec] of Object.entries(def.params)) {
    const v = raw[k];
    if (v === undefined) continue;
    if (typeof v === 'string' && spec.type === 'role') given[k] = roleFrom(v) ?? v;
    else if (typeof v === 'string' && spec.type === 'motion') given[k] = /^\{motion\.(.+)\}$/.exec(v.trim())?.[1] ?? v;
    else given[k] = v as Value;
    const got = coerce(spec, given[k]);
    if (got === undefined) notes.push(`${spec.label}：${String(v)} は読めないので既定にした`);
    else if (spec.type === 'range') {
      const n = typeof v === 'number' ? v : parseFloat(String(v));
      if (n > spec.max) notes.push(`${spec.label}：${String(v)} は上限の ${spec.max} にした`);
      else if (n < spec.min) notes.push(`${spec.label}：${String(v)} は下限の ${spec.min} にした`);
      else if (n !== got) notes.push(`${spec.label}：${String(v)} は刻みに合わせて ${got} にした`);
    }
  }
  const keys = Object.keys(raw);
  const unknown = keys.filter((k) => !(k in def.params));
  if (unknown.length && unknown.length < keys.length) notes.push(`${def.title} にない項目は読まなかった：${unknown.join('・')}`);
  if (keys.length && !keys.some((k) => k in def.params)) return { error: `「${name}」に使える項目がない（${keys.slice(0, 3).join('・')}）` };
  return { slot: { effect: def.name, values: resolve(def, given) } };
};
const withBackdrop = (slots: Slot[], bg: unknown, on: unknown): State => ({
  slots: slots.slice(0, MAX_PANES),
  backdrop: typeof bg === 'string' && own(backdrops, bg) ? bg : initialState.backdrop,
  surface: typeof on === 'string' && own(surfaces, on) ? on : initialState.surface,
});

/** Reads back any of the three formats (detected from the text). The error says where it failed. */
export function fromExport(text: string): Imported {
  const t = text.trim();
  if (!t) return { error: '何も貼られていない' };
  const notes: string[] = [];
  const done = (slots: Slot[], bg: unknown, on: unknown, none: string): Imported => (slots.length ? { state: withBackdrop(slots, bg, on), notes } : { error: none });
  if (t.startsWith('{')) {
    let json: Record<string, any>;
    try {
      json = JSON.parse(t);
    } catch (e) {
      const at = e instanceof Error ? /position (\d+)/.exec(e.message)?.[1] : undefined;
      return { error: at ? `JSON として読めない（${t.slice(0, Number(at)).split('\n').length} 行目付近）` : 'JSON として読めない' };
    }
    const slots: Slot[] = [];
    if (Array.isArray(json.slots)) {
      for (const [i, s] of json.slots.entries()) {
        if (!s || typeof s.effect !== 'string') return { error: `slots[${i}] に effect がない` };
        const r = slotFrom(s.effect, s.props ?? s.values ?? {}, notes);
        if ('error' in r) return r;
        slots.push(r.slot);
      }
      return done(slots, json.backdrop, json.surface, 'slots が空');
    }
    if (json.effect && typeof json.effect === 'object') {
      for (const [key, group] of Object.entries<any>(json.effect)) {
        const r = slotFrom(key.replace(/-\d+$/, ''), Object.fromEntries(Object.entries(group ?? {}).map(([k, tok]: [string, any]) => [k, tok?.$value])), notes);
        if ('error' in r) return r;
        slots.push(r.slot);
      }
      const ext = json.$extensions?.['nf.playground'] ?? {};
      return done(slots, ext.backdrop, ext.surface, 'effect が空');
    }
    return { error: 'slots（プリセット）も effect（Tokens JSON）もない' };
  }
  // CSS: --nf-effect-<effect>[-N]-<param>: value;
  const groups = new Map<string, Record<string, string>>();
  let bg: string | undefined;
  let on: string | undefined;
  let found = false;
  for (const m of t.matchAll(/--nf-effect-([a-z0-9-]+)\s*:\s*([^;}]+?)\s*(?=;|\}|$)/gm)) {
    const [, key, value] = m;
    found = true;
    if (key === 'backdrop') bg = value;
    else if (key === 'surface') on = value;
    else {
      const def = catalog.find((d) => key.startsWith(`${d.name}-`));
      if (!def) return { error: `--nf-effect-${key} の Effect が使えない` };
      const rest = key.slice(def.name.length + 1);
      const n = /^(\d+)-(.+)$/.exec(rest);
      const [id, param] = n ? [`${def.name}-${n[1]}`, n[2]] : [def.name, rest];
      groups.set(id, { ...groups.get(id), [param]: value });
    }
  }
  if (!found) return { error: '--nf-effect-… の変数も JSON も見つからない' };
  const others = [...new Set([...t.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]).filter((n) => !n.startsWith('--nf-effect-')))];
  if (others.length) notes.push(`--nf-effect-… 以外の変数は読まなかった：${others.join('・')}`);
  const slots: Slot[] = [];
  for (const [id, raw] of groups) {
    const r = slotFrom(id.replace(/-\d+$/, ''), raw, notes);
    if ('error' in r) return r;
    slots.push(r.slot);
  }
  return done(slots, bg, on, '--nf-effect-<effect>-<param> の変数がない');
}

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import { effectColorRoles, motionNames, type EffectColorRole, type ParamSpec } from '@nf/effects';
import { NatureTheme } from '@nf/themes';
import { Button } from '@nf/components/Button';
import { tokens, type Mode, type ThemeName } from '@nf/tokens';
import { PageHeader } from '../docs';
import { colorValue, effectTextContrast, fmt, TEXT_COLUMN_DIM, type ContrastResult } from '../docs/effectContrast';
import {
  backdrops,
  BODY_VAR,
  catalog,
  changed,
  coerce,
  defOf,
  fromSearch,
  HEADING_VAR,
  MAX_PANES,
  matchingPreset,
  nextSlot,
  randomValues,
  resolve,
  surfaces,
  toJsx,
  toSearch,
  type Backdrop,
  type Def,
  type Slot,
  type State,
  type Surface,
  type Value,
  type Values,
} from './state';
import './playground.css';

/** Moving previews in the gallery at once (cards in view only); the rest show a still frame. */
const MAX_LIVE_CARDS = 6;
const URL_DELAY_MS = 250;
const AA = 4.5;
const DIM = `${Math.round(TEXT_COLUMN_DIM * 100)}%`;
/** Units read out by screen readers. */
const UNIT_TEXT: Record<string, string> = { '°': '度', s: '秒' };
const STATUS_MS = 2400;
/** More params than this: the rest go under 詳細. */
const MAX_FRONT = 5;

const subscribeMedia = (query: string) => (cb: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
function useMedia(query: string) {
  return useSyncExternalStore(
    useMemo(() => subscribeMedia(query), [query]),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

type EffectComponent = ComponentType<Record<string, unknown>>;

/** Backdrop an effect is made for (gallery). */
const cardBackdrop = (def: Def): { theme: ThemeName; mode: Mode } =>
  def.gallery ??
  (def.bestMode === 'dark' ? (def.theme === 'ocean' ? { theme: 'ocean', mode: 'dark' } : { theme: 'base', mode: 'dark' }) : { theme: 'base', mode: 'light' });

/** Random values that keep AA on every backdrop (the check:effects rule); defaults after 24 tries. */
function readableRandom(def: Def): Values {
  for (let i = 0; i < 24; i++) {
    const values = randomValues(def);
    // a draw that equals a preset or the defaults is no news: draw again
    if (matchingPreset(def, values) || !changed(def, values).length) continue;
    const ok = Object.values(backdrops).every(({ theme, mode }) => {
      const layers = def.contrast(values as never, mode);
      return Object.values(surfaces).every(({ bg }) =>
        [HEADING_VAR, BODY_VAR].every((t) => effectTextContrast(layers, t, bg, theme, mode).column >= AA),
      );
    });
    if (ok) return values;
  }
  return resolve(def, {});
}

/** Another effect than `name`, at random. */
const pickOther = (name: string) => {
  const others = catalog.filter((d) => d.name !== name);
  return others[Math.floor(Math.random() * others.length)];
};

/** Small line icons (decorative; buttons carry aria-label). */
function Icon({ name }: { name: 'reset' | 'dice' | 'shuffle' | 'link' }) {
  const paths = {
    reset: 'M4 10a6 6 0 1 0 2-4.5M4 4v3.5h3.5',
    dice: 'M4 4h12v12H4zM8 8h.01M12 12h.01M12 8h.01M8 12h.01',
    shuffle: 'M3 6h3l8 8h3M3 14h3l2-2M12 8l2-2h3M15 4l2 2-2 2M15 12l2 2-2 2',
    link: 'M8.5 11.5a3 3 0 0 0 4.2 0l2.6-2.6a3 3 0 0 0-4.2-4.2l-.8.8M11.5 8.5a3 3 0 0 0-4.2 0l-2.6 2.6a3 3 0 0 0 4.2 4.2l.8-.8',
  } as const;
  return (
    <svg className="pg-icon" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Gallery: a grid on pc; below pc one row that scrolls, with a position line always shown. */
function GalleryStrip({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = list.current;
    const t = thumb.current;
    if (!el || !t) return;
    const sync = () => {
      const ratio = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
      const max = el.scrollWidth - el.clientWidth;
      t.style.width = `${ratio * 100}%`;
      t.style.left = `${max > 0 ? (el.scrollLeft / max) * (1 - ratio) * 100 : 0}%`;
    };
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', sync);
      ro.disconnect();
    };
  }, []);
  return (
    <div className="pg-gallery-wrap">
      <ul ref={list} className="pg-gallery">
        {children}
      </ul>
      <span className="pg-gallery__track" aria-hidden="true">
        <span ref={thumb} className="pg-gallery__thumb" />
      </span>
    </div>
  );
}

/* ---------- copy with feedback next to the button ---------- */

function CopyButton({
  label,
  text,
  done,
  onStatus,
  children,
}: {
  label: string;
  text: () => string;
  done: string;
  onStatus?: (text: string) => void;
  children?: ReactNode;
}) {
  const [state, setState] = useState<{ kind: 'idle' | 'done' | 'fail'; value: string }>({ kind: 'idle', value: '' });
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (state.kind === 'fail') field.current?.select();
    if (state.kind !== 'done') return;
    const t = setTimeout(() => setState({ kind: 'idle', value: '' }), 2400);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async () => {
    const value = text();
    try {
      await navigator.clipboard.writeText(value);
      setState({ kind: 'done', value });
      onStatus?.(done);
    } catch {
      setState({ kind: 'fail', value });
      onStatus?.('コピーできなかった。選択済みの欄からコピー');
    }
  };
  return (
    <span className="pg-copy">
      <Button size="s" variant="secondary" onClick={copy} aria-label={children ? label : undefined} title={children ? label : undefined}>
        {children ?? label}
      </Button>
      {!onStatus && (
        <span className="pg-copy__status" role="status">
          {state.kind === 'done' ? done : state.kind === 'fail' ? 'コピーできなかった。選択済みの欄からコピー' : ''}
        </span>
      )}
      {state.kind === 'fail' && <input ref={field} className="pg-copy__field" readOnly value={state.value} aria-label={label} onFocus={(e) => e.target.select()} />}
    </span>
  );
}

/** Horizontal scroller with a fade on the right while more is hidden there. */
function CodeScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    const pre = box?.querySelector('pre');
    if (!box || !pre) return;
    const sync = () => {
      const more = pre.scrollWidth - pre.clientWidth - pre.scrollLeft > 1;
      if (more) box.dataset.more = '';
      else delete box.dataset.more;
    };
    sync();
    pre.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(pre);
    return () => {
      pre.removeEventListener('scroll', sync);
      ro.disconnect();
    };
  });
  return (
    <div ref={ref} className="pg-code__scroll">
      {children}
    </div>
  );
}

/* ---------- gallery ---------- */

/** Card-only boost: strength × 1.3 (hover / focus × 1.6), amount × 1.2 (× 1.5), within each range. */
const BOOST = { strength: [1.3, 1.6], amount: [1.2, 1.5] } as const;
const STRENGTH_KEYS = ['opacity', 'strength', 'intensity'];
const AMOUNT_KEYS = ['density', 'count'];
function showcase(def: Def, hot: boolean): Values {
  const out: Values = {};
  for (const [k, p] of Object.entries(def.params)) {
    if (p.type !== 'range') continue;
    const f = STRENGTH_KEYS.includes(k) ? BOOST.strength : AMOUNT_KEYS.includes(k) ? BOOST.amount : undefined;
    if (f) out[k] = coerce(p, p.default * f[hot ? 1 : 0])!;
  }
  return out;
}

function GalleryCard({
  def,
  live,
  selected,
  playable,
  onVisible,
  onSelect,
}: {
  def: Def;
  live: boolean;
  selected: boolean;
  playable: boolean;
  onVisible: (name: string, visible: boolean) => void;
  onSelect: (def: Def) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => onVisible(def.name, e.isIntersecting), { rootMargin: '64px' });
    io.observe(el);
    return () => {
      io.disconnect();
      onVisible(def.name, false);
    };
  }, [def.name, onVisible]);
  const Effect = def.component as EffectComponent;
  const { theme, mode } = cardBackdrop(def);
  const moving = live && playable;
  const [hot, setHot] = useState(false);
  const values = useMemo(() => showcase(def, hot), [def, hot]);
  return (
    <li
      ref={ref}
      className="pg-card"
      data-selected={selected || undefined}
      data-hot={hot || undefined}
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
    >
      <NatureTheme theme={theme} mode={mode} scope="element" className="pg-card__preview">
        {/* moving: a virtual pointer drifts over it; otherwise one still frame */}
        <Effect key={moving ? 'demo' : 'still'} {...values} {...(moving ? { demo: true, allowTouch: true, allowReducedMotion: true } : { still: true })} />
      </NatureTheme>
      <div className="pg-card__body">
        <button type="button" className="pg-card__button" aria-pressed={selected} onClick={() => onSelect(def)}>
          {def.title}
          <span className="pg-card__ja">{def.nameJa}</span>
        </button>
        <p className="pg-card__text">{def.description}</p>
      </div>
    </li>
  );
}

/* ---------- controls ---------- */

function Control({ spec, value, swatch, onChange }: { spec: ParamSpec; value: Value; swatch: (r: EffectColorRole) => string; onChange: (v: Value) => void }) {
  const id = useId();
  switch (spec.type) {
    case 'range':
      return (
        <div className="pg-control pg-control--range">
          <label htmlFor={id}>{spec.label}</label>
          <output htmlFor={id}>
            {Number(value).toFixed(spec.step < 0.1 ? 2 : spec.step < 1 ? 1 : 0)}
            {spec.unit}
          </output>
          <input
            id={id}
            type="range"
            min={spec.min}
            max={spec.max}
            step={spec.step}
            value={Number(value)}
            aria-valuetext={spec.unit ? `${value}${UNIT_TEXT[spec.unit] ?? spec.unit}` : undefined}
            style={{ '--pg-fill': `${((Number(value) - spec.min) / (spec.max - spec.min)) * 100}%` } as CSSProperties}
            onChange={(e) => onChange(parseFloat(e.target.value))}
          />
        </div>
      );
    case 'role':
      return (
        <fieldset className="pg-control pg-control--role">
          <legend>{spec.label}</legend>
          <div className="pg-swatches">
            {spec.options.map((r) => (
              <label key={r} className="pg-swatch">
                <input type="radio" name={id} value={r} checked={value === r} onChange={() => onChange(r)} />
                <span className="pg-swatch__chip" style={{ background: swatch(r) }} aria-hidden="true" />
                <span className="pg-swatch__name">{r}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );
    case 'motion':
      return (
        <div className="pg-control">
          <label htmlFor={id}>{spec.label}</label>
          <select id={id} value={String(value)} onChange={(e) => onChange(e.target.value)}>
            {motionNames.map((m) => (
              <option key={m} value={m}>
                {m}（{tokens.motion[m].duration}）
              </option>
            ))}
          </select>
        </div>
      );
    case 'boolean':
      return (
        <label className="pg-control pg-control--switch">
          <input type="checkbox" role="switch" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          <span>{spec.label}</span>
        </label>
      );
  }
}

function Segmented({ label, value, options, onChange }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  const name = useId();
  return (
    <fieldset className="pg-segmented">
      <legend>{label}</legend>
      <div className="pg-segmented__options">
        {options.map(([v, text]) => (
          <label key={v}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
            <span>{text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ---------- stage ---------- */

function Pane({
  slot,
  index,
  active,
  count,
  playable,
  contrast,
  mode,
  onActivate,
  onRemove,
}: {
  slot: Slot;
  index: number;
  active: boolean;
  count: number;
  playable: boolean;
  contrast: { heading: ContrastResult; body: ContrastResult };
  mode: Mode;
  onActivate: (i: number) => void;
  onRemove: (i: number) => void;
}) {
  const def = defOf(slot.effect);
  const Effect = def.component as EffectComponent;
  const preset = matchingPreset(def, slot.values);
  const label = preset?.label ?? (changed(def, slot.values).length ? 'カスタム' : '既定');
  const text = useRef<HTMLDivElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  // right edge of the text column (like Hero): the effect stays quiet up to it
  useLayoutEffect(() => {
    const t = text.current;
    const p = pane.current;
    if (!t || !p) return;
    const ro = new ResizeObserver(() => {
      const shown = t.offsetParent !== null;
      const end = shown ? t.getBoundingClientRect().right - p.getBoundingClientRect().left : 0;
      p.style.setProperty('--pg-text-end', `${Math.round(end)}px`);
    });
    ro.observe(t);
    ro.observe(p);
    return () => ro.disconnect();
  }, []);
  const ok = contrast.body.column >= AA && contrast.heading.column >= AA;
  const name = <span title={`${def.title}・${label}`}>{def.nameJa}</span>;
  // a virtual pointer until the first touch, then the real one
  const [touched, setTouched] = useState(false);
  const offMode = def.bestMode && def.bestMode !== mode;
  return (
    // a press anywhere in the pane makes it the one being edited (effects still get the press)
    <figure className="pg-pane" data-active={active || undefined} onPointerDown={() => count > 1 && !active && onActivate(index)}>
      <div
        ref={pane}
        className="pg-pane__stage"
        // synthetic moves after a scroll have no movement: only a real move or press counts
        onPointerMove={(e) => (e.movementX || e.movementY) && setTouched(true)}
        onPointerDown={() => setTouched(true)}>
        <div className="pg-pane__effect">
          <Effect key={def.name} {...slot.values} allowTouch {...(playable ? { allowReducedMotion: true, demo: !touched } : { still: true })} />
        </div>
        <div ref={text} className="pg-pane__text">
          <p className="pg-pane__eyebrow">{def.nameJa}</p>
          <p className="pg-pane__title">静かな庭に、季節が降りる。</p>
          <p className="pg-pane__lead">本文の列では Effect を {DIM} に弱める。</p>
        </div>
      </div>
      {active && count > 1 && (
        <span className="pg-pane__editing" aria-hidden="true">
          編集中
        </span>
      )}
      <figcaption className="pg-pane__caption">
        {count > 1 ? (
          <>
            <button
              type="button"
              className="pg-pane__select"
              aria-pressed={active}
              aria-label={`${index + 1}番目：${def.title}（${label}）を編集`}
              onClick={() => onActivate(index)}
            >
              {name}
            </button>
            <button
              type="button"
              className="pg-pane__remove"
              aria-label={`${index + 1}番目（${def.title}）を外す`}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => onRemove(index)}
            >
              <span className="pg-pane__remove-text">外す</span>
              <span className="pg-pane__remove-mark" aria-hidden="true">
                ×
              </span>
            </button>
          </>
        ) : (
          <span className="pg-pane__name">{name}</span>
        )}
        {offMode && <span className="pg-pane__mode">{def.bestMode} 向け</span>}
        <span className="pg-contrast" data-ok={ok || undefined}>
          <span className="pg-contrast__badge">{ok ? 'AA 適合' : 'AA 未満'}</span>
          <span>見出し {fmt(contrast.heading.column)}</span>
          <span>本文 {fmt(contrast.body.column)}</span>
        </span>
        <span className="pg-contrast__muted" title="Effect の最も濃い所と背景の比">
          Effect の見え方 {fmt(contrast.body.visibility)}（目安・合否の対象外）
        </span>
      </figcaption>
    </figure>
  );
}

/* ---------- page ---------- */

export function Playground() {
  const [search, setSearch] = useSearchParams();
  const [state, setState] = useState<State>(() => fromSearch(search));
  const [active, setActive] = useState(0);
  const [allowRM, setAllowRM] = useState(false);
  const [visible, setVisible] = useState<string[]>([]);
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const playable = !reduced || allowRM;
  const stageRef = useRef<HTMLElement>(null);
  const [scope, setScope] = useState<'cell' | 'all'>('cell');
  const codeId = useId();

  // opened with settings in the query: go to the stage (after the layout's scroll to top)
  useEffect(() => {
    if (!search.has('e0')) return;
    const t = setTimeout(() => stageRef.current?.scrollIntoView({ block: 'start' }), 0);
    return () => clearTimeout(t);
    // once, on open
  }, []);

  // keep the URL in step (replace, debounced)
  useEffect(() => {
    const t = setTimeout(() => setSearch(toSearch(state), { replace: true, preventScrollReset: true }), URL_DELAY_MS);
    return () => clearTimeout(t);
  }, [state, setSearch]);

  const { theme, mode } = backdrops[state.backdrop];
  const slotIndex = Math.min(active, state.slots.length - 1);
  const slot = state.slots[slotIndex];
  const def = defOf(slot.effect);

  const setSlot = (i: number, next: Slot) => setState((s) => ({ ...s, slots: s.slots.map((x, j) => (j === i ? next : x)) }));
  const setValue = (key: string, v: Value) => setSlot(slotIndex, { ...slot, values: { ...slot.values, [key]: v } });
  const choose = (d: Def) => {
    setSlot(slotIndex, { effect: d.name, values: resolve(d, {}) });
    if (d.bestMode === 'dark' && backdrops[state.backdrop].mode !== 'dark') setState((s) => ({ ...s, backdrop: d.theme === 'ocean' ? 'ocean' : 'base-dark' }));
  };
  // after a pane is removed: focus the next pane's select button, or the panel title when one is left
  const focusAfterRemove = useRef<number | null>(null);
  const remove = (i: number) => {
    focusAfterRemove.current = i;
    setState((s) => ({ ...s, slots: s.slots.filter((_, j) => j !== i) }));
    setActive((a) => (a > i ? a - 1 : a === i ? 0 : a));
    announce(`${i + 1}番目を外した`);
  };
  useEffect(() => {
    const i = focusAfterRemove.current;
    if (i === null) return;
    focusAfterRemove.current = null;
    const buttons = stageRef.current?.querySelectorAll<HTMLButtonElement>('.pg-pane__select') ?? [];
    if (buttons.length) buttons[Math.min(i, buttons.length - 1)].focus();
    else panelTitle.current?.focus();
  }, [state.slots.length]);
  const [status, setStatus] = useState('');
  const announce = (text: string) => setStatus(text);
  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(''), STATUS_MS);
    return () => clearTimeout(t);
  }, [status]);
  const panelTitle = useRef<HTMLHeadingElement>(null);
  const setCount = (n: number) =>
    setState((s) => {
      const slots = s.slots.slice(0, n);
      while (slots.length < n) slots.push(nextSlot(slots));
      return { ...s, slots };
    });

  const onVisible = useCallback((name: string, on: boolean) => {
    setVisible((v) => (on ? (v.includes(name) ? v : [...v, name]) : v.filter((n) => n !== name)));
  }, []);
  const live = new Set(catalog.filter((d) => visible.includes(d.name)).slice(0, MAX_LIVE_CARDS).map((d) => d.name));

  const contrastOf = (s: Slot) => {
    const layers = defOf(s.effect).contrast(s.values as never, mode);
    const bg = surfaces[state.surface].bg;
    return { heading: effectTextContrast(layers, HEADING_VAR, bg, theme, mode), body: effectTextContrast(layers, BODY_VAR, bg, theme, mode) };
  };
  const swatch = (r: EffectColorRole) => colorValue(effectColorRoles[r], theme, mode);
  const jsx = useMemo(() => {
    const names = [...new Set(state.slots.map((s) => defOf(s.effect).title))];
    return `import { ${names.join(', ')} } from '@nature-fusion/design-system/effects';\n\n${state.slots.map(toJsx).join('\n')}`;
  }, [state.slots]);
  const shareUrl = () => `${window.location.origin}${window.location.pathname}?${toSearch(state).toString()}`;
  const reset = () => {
    setSlot(slotIndex, { ...slot, values: resolve(def, {}) });
    announce('既定値に戻した');
  };
  /** Values (or effect + values) at random, on this cell or every cell; always AA. */
  const randomize = (effect: boolean) => {
    const targets = scope === 'all' && state.slots.length > 1 ? state.slots.map((_, i) => i) : [slotIndex];
    setState((s) => ({
      ...s,
      slots: s.slots.map((x, i) => {
        if (!targets.includes(i)) return x;
        const d = effect ? pickOther(x.effect) : defOf(x.effect);
        return { effect: d.name, values: readableRandom(d) };
      }),
    }));
    announce(`${effect ? 'Effect をランダムに' : '値をランダムに'}${targets.length > 1 ? '（全部）' : ''}。AA 適合`);
  };
  const preset = matchingPreset(def, slot.values);
  // many params: the first ranges and the color up front, the rest under 詳細
  const entries = Object.entries(def.params);
  const front = entries.length > MAX_FRONT ? new Set([...entries.filter(([, p]) => p.type === 'range').slice(0, 4), ...entries.filter(([, p]) => p.type === 'role')].map(([k]) => k)) : undefined;
  const main = front ? entries.filter(([k]) => front.has(k)) : entries;
  const more = front ? entries.filter(([k]) => !front.has(k)) : [];
  const offMode = state.slots.map((s) => defOf(s.effect)).filter((d, i, all) => d.bestMode && d.bestMode !== mode && all.indexOf(d) === i);

  return (
    <div className="pg">
      <PageHeader title="Playground" status="beta" lead="Effect の調整と比較。" />

      {reduced && (
        <div className="pg-motion-note">
          <p>{allowRM ? '動きを減らす設定：再生中。' : '動きを減らす設定：静止画で表示中。'}</p>
          <Button size="s" variant="secondary" aria-pressed={allowRM} onClick={() => setAllowRM((on) => !on)}>
            この設定でも再生する
          </Button>
        </div>
      )}

      <div className="pg-workbench">
        <div className="pg-workbench__main">
          <section aria-labelledby="pg-gallery">
            <h2 id="pg-gallery" className="pg-visually-hidden">
              ギャラリー
            </h2>
            <GalleryStrip>
              {catalog.map((d) => (
                <GalleryCard
                  key={d.name}
                  def={d}
                  live={live.has(d.name)}
                  selected={d.name === slot.effect}
                  playable={playable}
                  onVisible={onVisible}
                  onSelect={(x) => {
                    choose(x);
                    stageRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
                    // keyboard / screen reader: continue at the controls of the chosen effect
                    panelTitle.current?.focus({ preventScroll: true });
                  }}
                />
              ))}
            </GalleryStrip>
          </section>

          <div className="pg-toolbar">
            <div className="pg-toolbar__group">
              <Segmented label="背景" value={state.backdrop} options={Object.entries(backdrops).map(([k, v]) => [k, v.label])} onChange={(v) => setState((s) => ({ ...s, backdrop: v as Backdrop }))} />
              {offMode.length > 0 && (
                <p className="pg-mode-note">
                  {offMode.map((d) => d.title).join('・')} は {offMode[0].bestMode} 向け。
                </p>
              )}
            </div>
            <Segmented label="面" value={state.surface} options={Object.entries(surfaces).map(([k, v]) => [k, v.label])} onChange={(v) => setState((s) => ({ ...s, surface: v as Surface }))} />
            <Segmented
              label="比較"
              value={String(state.slots.length)}
              options={Array.from({ length: MAX_PANES }, (_, i) => [String(i + 1), i ? `${i + 1} 分割` : '1 つ'])}
              onChange={(v) => {
                setCount(Number(v));
                if (active >= Number(v)) setActive(0);
              }}
            />
          </div>

          <section ref={stageRef} className="pg-workbench__stage" aria-label="ステージ">
            <NatureTheme theme={theme} mode={mode} scope="element" className="pg-stage">
              <div className="pg-stage__grid" data-count={state.slots.length} data-surface={state.surface}>
                {state.slots.map((s, i) => (
                  <Pane key={i} slot={s} index={i} active={i === slotIndex} count={state.slots.length} playable={playable} contrast={contrastOf(s)} mode={mode} onActivate={setActive} onRemove={remove} />
                ))}
              </div>
            </NatureTheme>
            <p className="pg-note">コントラスト = 計算値（Effect の最大時、本文の列で {DIM}）。基準 {AA}:1。</p>
          </section>
        </div>

        <aside className="pg-panel" aria-labelledby="pg-panel-title">
          <div className="pg-panel__sticky">
          <div className="pg-panel__head">
            <h2 id="pg-panel-title" ref={panelTitle} tabIndex={-1} className="pg-heading">
              {def.title}
              <span className="pg-panel__ja">{def.nameJa}</span>
              {state.slots.length > 1 && <span className="pg-panel__pane">{slotIndex + 1} 番目</span>}
            </h2>
            <label className="pg-control">
              <span>Effect</span>
              <select value={def.name} onChange={(e) => choose(defOf(e.target.value))}>
                {catalog.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.title}（{d.nameJa}）
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="pg-presets" role="group" aria-label="プリセット">
            {def.presets.map((p) => (
              <button
                key={p.id}
                type="button"
                className="pg-chip"
                aria-pressed={preset?.id === p.id}
                onClick={() => {
                  setSlot(slotIndex, { ...slot, values: resolve(def, p.values as Partial<Values>) });
                  announce(`プリセット「${p.label}」にした`);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
          </div>

          <div className="pg-controls">
            {main.map(([k, spec]) => (
              <Control key={`${def.name}-${k}`} spec={spec} value={slot.values[k]} swatch={swatch} onChange={(v) => setValue(k, v)} />
            ))}
            {more.length > 0 && (
              <details className="pg-more">
                <summary>詳細（{more.length}）</summary>
                <div className="pg-controls">
                  {more.map(([k, spec]) => (
                    <Control key={`${def.name}-${k}`} spec={spec} value={slot.values[k]} swatch={swatch} onChange={(v) => setValue(k, v)} />
                  ))}
                </div>
              </details>
            )}
          </div>

          <div className="pg-code">
            <div className="pg-code__head">
              <h3 id={codeId}>コード</h3>
              <CopyButton label="コードをコピー" text={() => jsx} done="コピーした" />
            </div>
            <CodeScroll>
              <pre aria-labelledby={codeId} tabIndex={0}>
                <code>{jsx}</code>
              </pre>
            </CodeScroll>
          </div>

          <div className="pg-actions">
            {state.slots.length > 1 && (
              <Segmented label="ランダムの対象" value={scope} options={[['cell', 'このセル'], ['all', '全部']]} onChange={(v) => setScope(v as 'cell' | 'all')} />
            )}
            <div className="pg-actions__row">
              <Button size="s" variant="secondary" aria-label="既定値に戻す" title="既定値に戻す" onClick={reset}>
                <Icon name="reset" />
                <span className="pg-actions__short">既定</span>
              </Button>
              <div className="pg-actions__group" role="group" aria-labelledby="pg-random-label">
                <span id="pg-random-label" className="pg-actions__group-label">
                  ランダム
                </span>
                <Button size="s" variant="secondary" aria-label="値をランダム" title="値をランダム" onClick={() => randomize(false)}>
                  <Icon name="dice" />
                  <span className="pg-actions__short">値</span>
                </Button>
                <Button size="s" variant="secondary" aria-label="Effect をランダム" title="Effect をランダム（値も）" onClick={() => randomize(true)}>
                  <Icon name="shuffle" />
                  <span className="pg-actions__short">Effect</span>
                </Button>
              </div>
              <CopyButton label="共有 URL をコピー" text={shareUrl} done="共有 URL をコピーした" onStatus={announce}>
                <Icon name="link" />
                <span className="pg-actions__short">共有</span>
              </CopyButton>
            </div>
            <span className="pg-actions__status" role="status">
              {status}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Playground;

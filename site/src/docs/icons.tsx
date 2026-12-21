import { useDeferredValue, useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react';
import { TextField } from '@nf/components/TextField';
import { Button } from '@nf/components/Button';
import { ToggleButton } from '@nf/components/ToggleButton';
import { themeNames, type ThemeName } from '@nf/tokens';
import { Icon, hasFilled, iconList, iconSizes, iconStroke, iconWeights, type Glyph, type IconWeight } from '@nf/icons';
import { ScrollRegion } from './index';
import motionSrc from '../../../tokens/semantic/motion.json';
import './icons.css';

const glyphOf = (name: string) => iconList.find((c) => c.glyph.name === name)!.glyph;
const componentName = (g: Glyph) => g.name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase()) + 'Icon';

/* ---------- grid and keylines ---------- */

type Keyline = { id: Glyph['keyline']; label: string; size: string; shape: ReactNode; sample: string };
const keylines: Keyline[] = [
  { id: 'circle', label: '円', size: '直径 18', shape: <circle cx="12" cy="12" r="9" vectorEffect="non-scaling-stroke" />, sample: 'sun' },
  { id: 'square', label: '正方形', size: '18 × 18', shape: <rect x="3" y="3" width="18" height="18" rx="2" vectorEffect="non-scaling-stroke" />, sample: 'external' },
  { id: 'portrait', label: '縦長', size: '16 × 20', shape: <rect x="4" y="2" width="16" height="20" rx="2" vectorEffect="non-scaling-stroke" />, sample: 'chevron-left' },
  { id: 'landscape', label: '横長', size: '20 × 16', shape: <rect x="2" y="4" width="20" height="16" rx="2" vectorEffect="non-scaling-stroke" />, sample: 'menu' },
];

/** 24 grid × 8: safe area, keyline and one glyph drawn on it. */
export function IconKeylines() {
  return (
    <figure className="doc-icon-keylines">
      <ul>
        {keylines.map((k) => (
          <li key={k.id}>
            <svg viewBox="0 0 24 24" role="img" aria-label={`${k.label}のキーライン（${k.size}）と ${componentName(glyphOf(k.sample))}`}>
              <path className="doc-icon-keylines__safe" d="M0 0h24v24H0ZM2 2v20h20V2Z" fillRule="evenodd" />
              <path className="doc-icon-keylines__grid" d={Array.from({ length: 23 }, (_, i) => `M${i + 1} 0v24M0 ${i + 1}h24`).join('')} strokeWidth={1} vectorEffect="non-scaling-stroke" />
              <g className="doc-icon-keylines__line" fill="none" strokeWidth={1.5}>{k.shape}</g>
              <g className="doc-icon-keylines__glyph" stroke="currentColor" strokeWidth={iconStroke[24].regular} strokeLinecap="round" strokeLinejoin="round">
                {glyphOf(k.sample).parts.map((p, i) => (
                  <path key={i} d={p.d} fill={p.fill === 'always' ? 'currentColor' : 'none'} />
                ))}
              </g>
            </svg>
            <span>
              {k.label}　{k.size}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="doc-grid-legend">
        <span><i data-kind="safe" />安全域（外周 2）</span>
        <span><i data-kind="keyline" />キーライン</span>
        <span><i data-kind="glyph" />アイコン（24・regular）</span>
      </figcaption>
    </figure>
  );
}

/* ---------- stroke ---------- */

const sizeText: Record<number, { scale: string; px: number }> = {
  16: { scale: 'label-* / body-sm / body-md（12–16）', px: 16 },
  20: { scale: 'body-lg / title-*（21）', px: 21 },
  24: { scale: 'headline 以上（24–）', px: 24 },
};
const weightValue: Record<IconWeight, number> = { regular: 400, semibold: 600 };

/** Stroke width by size × weight, with the icon beside text of that weight. */
export function IconStrokeTable() {
  return (
    <ScrollRegion className="doc-table-wrap">
      <table className="doc-table doc-icon-stroke">
        <thead>
          <tr>
            <th>大きさ</th>
            <th>横の文字</th>
            {iconWeights.map((w) => (
              <th key={w}>
                {w}（文字 {weightValue[w]}–{weightValue[w] + 100}）
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {iconSizes.map((size) => (
            <tr key={size}>
              <td><span className="doc-cell">{size}</span></td>
              <td><span className="doc-cell"><code>{sizeText[size].scale}</code></span></td>
              {iconWeights.map((w) => (
                <td key={w}>
                  <span className="doc-cell doc-icon-stroke__cell">
                    <span className="doc-icon-stroke__sample" style={{ fontSize: sizeText[size].px, fontWeight: weightValue[w] }}>
                      <Icon glyph={glyphOf('check')} size={size} weight={w} />
                      完了
                    </span>
                    <span>{iconStroke[size][w]}px</span>
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollRegion>
  );
}

/* ---------- three themes ---------- */

const themeLabel: Record<ThemeName, string> = { base: 'Base', moss: 'Moss', ocean: 'Ocean', mist: 'Mist' };
const compareOrder: ThemeName[] = (['base', 'ocean', 'moss', 'mist'] as const).filter((t) => themeNames.includes(t));

type ShimmerSrc = { motion?: { shimmer?: { duration?: { $value: string }; $reduced?: { duration: string } } } };
const themeJson = Object.fromEntries(
  Object.entries(import.meta.glob<ShimmerSrc>('../../../tokens/themes/*.json', { eager: true, import: 'default' })).map(([path, json]) => [path.replace(/^.*\/|\.json$/g, ''), json]),
) as Record<ThemeName, ShimmerSrc>;
/** `{duration.150}` → 150 */
const refMs = (ref: string) => Number(ref.match(/\d+/)![0]);
/** Fill change = the theme's shimmer duration, from the tokens (not measured: reduced motion would read its own value). */
const shimmerText = (theme: ThemeName) => {
  const base = (motionSrc as ShimmerSrc).motion!.shimmer!;
  const d = refMs(themeJson[theme]?.motion?.shimmer?.duration?.$value ?? base.duration!.$value);
  const reduced = refMs(base.$reduced!.duration);
  return reduced === d ? `塗り ${d}ms` : `塗り ${d}ms（動きを減らす設定 = ${reduced}ms）`;
};

/** Values read from the page: text weight → stroke, inner corner. Measured, so they follow the tokens. */
function useMeasured(root: RefObject<HTMLElement | null>) {
  const [m, setM] = useState<Record<string, string>>({});
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const out: Record<string, string> = {};
    el.querySelectorAll<HTMLElement>('[data-measure]').forEach((row) => {
      const svg = row.querySelector('svg');
      if (svg?.parentElement) out[row.dataset.measure!] = `文字 ${getComputedStyle(svg.parentElement).fontWeight} → 線 ${parseFloat(getComputedStyle(svg).strokeWidth)}px`;
    });
    const cs = getComputedStyle(el);
    out.inner = `角 ${cs.getPropertyValue('--nf-shape-inner').trim()}・端 ${cs.getPropertyValue('--nf-icon-line-cap').trim()}`;
    setM(out);
  }, [root]);
  return m;
}

function IconThemeColumn({ theme }: { theme: ThemeName }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const m = useMeasured(ref);
  const meta = (k: string) => <span className="doc-icon-theme__meta">{m[k] ?? '—'}</span>;
  return (
    <div ref={ref} className="doc-icon-theme" data-theme={theme} role="group" aria-label={themeLabel[theme]}>
      <p className="doc-icon-theme__name">{themeLabel[theme]}</p>
      <div className="doc-icon-theme__row" data-measure="headline">
        <p className="nf-typescale-headline-sm doc-icon-theme__text">
          <Icon glyph={glyphOf('sun')} size={24} />天気
        </p>
        {meta('headline')}
      </div>
      <div className="doc-icon-theme__row" data-measure="body">
        <p className="nf-typescale-body-md doc-icon-theme__text">
          <Icon glyph={glyphOf('info')} />本文の横
        </p>
        {meta('body')}
      </div>
      <div className="doc-icon-theme__row" data-measure="button">
        <Button variant="secondary"><Icon glyph={glyphOf('sort')} />並び替え</Button>
        {meta('button')}
      </div>
      <div className="doc-icon-theme__row">
        <ToggleButton pressed={on} onPressedChange={setOn}>
          <Icon glyph={glyphOf('bell')} filled={on} />通知
        </ToggleButton>
        <span className="doc-icon-theme__meta">{shimmerText(theme)}</span>
      </div>
      <p className="doc-icon-theme__shape">{m.inner ?? '—'}</p>
      {theme === 'moss' && <p className="doc-icon-theme__note">行間と部品の大きさは Moss の密度（Theme の値）。</p>}
    </div>
  );
}

/** Same icons in Base / Ocean / Moss / Mist beside their text: weight from the text, corners from Shape, fill from Motion. */
export function IconThemeCompare() {
  return (
    <div className="doc-icon-themes">
      {compareOrder.map((t) => <IconThemeColumn key={t} theme={t} />)}
    </div>
  );
}

/* ---------- states ---------- */

/** Outline → filled for every glyph with a filled variant. */
export function IconStates() {
  return (
    <ul className="doc-icon-states">
      {iconList
        .filter((c) => hasFilled(c.glyph))
        .map((c) => (
          <li key={c.glyph.name}>
            <span><Icon glyph={c.glyph} size={24} />通常</span>
            <span><Icon glyph={c.glyph} size={24} filled />選択・現在地</span>
            <code>{componentName(c.glyph)}</code>
          </li>
        ))}
    </ul>
  );
}

/* ---------- gallery ---------- */

/** Words a glyph is found by: names, meaning, aliases. */
const searchText = (g: Glyph) => [g.name, componentName(g), g.meaning, ...g.aliases].join(' ').toLowerCase();

/** Every icon as a grid of tiles (search by name and alias); the chosen one opens at 16 / 20 / 24 × weight (and filled). */
export function IconGallery() {
  // query = what the field shows; term = what the list is filtered by. While an IME composes (Japanese before it is
  // confirmed) only the field follows: the list and the count (role="status") wait for compositionend, then filter once.
  // Chrome sends the last input before compositionend, so the confirmed value is read there too.
  const [query, setQuery] = useState('');
  const [term, setTerm] = useState('');
  const composing = useRef(false);
  const [chosen, setChosen] = useState(iconList[0].glyph.name);
  const q = useDeferredValue(term).trim().toLowerCase();
  const shown = iconList.filter(({ glyph }) => !q || q.split(/\s+/).every((w) => searchText(glyph).includes(w)));
  const glyph = (shown.find((c) => c.glyph.name === chosen) ?? shown[0])?.glyph;
  const detailId = useId();
  const detailRef = useRef<HTMLElement>(null);
  return (
    <div className="doc-icon-search">
      <div className="doc-icon-search__bar">
        <TextField
          label="名前・別名で探す"
          type="search"
          value={query}
          onChange={(e) => {
            const v = e.currentTarget.value;
            setQuery(v);
            if (!composing.current && !(e.nativeEvent as InputEvent).isComposing) setTerm(v);
          }}
          onCompositionStart={() => { composing.current = true; }}
          onCompositionEnd={(e) => {
            composing.current = false;
            setTerm(e.currentTarget.value);
          }}
          placeholder="例：通知・arrow・閉じる"
          autoComplete="off"
        />
        <p className="doc-icon-search__count" role="status">
          {shown.length} / {iconList.length}
        </p>
      </div>
      {shown.length === 0 || !glyph ? (
        <p className="doc-muted">該当なし</p>
      ) : (
        <>
          <section ref={detailRef} id={detailId} className="doc-icon-detail" aria-label={componentName(glyph)}>
            <div className="doc-icon-gallery__head">
              <code>{componentName(glyph)}</code>
              <span>{glyph.meaning}</span>
              <span className="doc-icon-gallery__aliases">{glyph.aliases.join('・')}</span>
              {glyph.dense && <span className="doc-icon-gallery__aliases">線の多い形（dense）：16 の semibold = regular</span>}
            </div>
            <table className="doc-icon-gallery__grid">
              <thead>
                <tr>
                  <td />
                  {iconSizes.map((s) => <th key={s} scope="col">{s}</th>)}
                </tr>
              </thead>
              <tbody>
                {iconWeights.map((w) => (
                  <tr key={w}>
                    <th scope="row">{w}</th>
                    {iconSizes.map((s) => (
                      <td key={s}><Icon glyph={glyph} size={s} weight={w} /></td>
                    ))}
                  </tr>
                ))}
                {hasFilled(glyph) && (
                  <tr>
                    <th scope="row">filled</th>
                    {iconSizes.map((s) => (
                      <td key={s}><Icon glyph={glyph} size={s} filled /></td>
                    ))}
                  </tr>
                )}
              </tbody>
            </table>
          </section>
          <ul className="doc-icon-grid" aria-label="アイコン">
            {shown.map(({ glyph: g }) => (
              <li key={g.name}>
                <button
                  type="button"
                  aria-pressed={g.name === glyph.name}
                  aria-controls={detailId}
                  onClick={() => {
                    setChosen(g.name);
                    const d = detailRef.current;
                    // detail sits above the grid: bring it into view when its top is off screen
                    if (d && d.getBoundingClientRect().top < parseFloat(getComputedStyle(d).scrollMarginTop)) d.scrollIntoView({ block: 'start' });
                  }}
                >
                  <Icon glyph={g} size={24} />
                  <span>{g.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

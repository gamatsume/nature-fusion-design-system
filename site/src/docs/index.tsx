import { Children, Fragment, cloneElement, isValidElement, useEffect, useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode, type RefObject } from 'react';
import type { MDXComponents } from 'mdx/types';
import { Link as RouterLink } from 'react-router';
import { breakpoints, colorPalettes, colorTones, ref, modes, themeModes, themeNames, themeScopeTokens, themeTokens, tokens, type Mode, type ThemeName } from '@nf/tokens';
import { NatureTheme, themeDefinitions } from '@nf/themes';
import { Button } from '@nf/components/Button';
import { CheckIcon, CloseIcon } from '@nf/icons';
import { getEffectDefinition, type ParamSpec } from '@nf/effects';
import { useHashTarget } from './useHashTarget';
import { CodeCopy, CopyHint, CopyName, copyText } from './copy';
import { PageFacts } from './lineage';
import { effectTextContrast, fmt, layersOf, modesOf } from './effectContrast';
// Token sources: used only to show which primitive each semantic token refers to.
import colorSrc from '../../../tokens/semantic/color.json';
import typescaleSrc from '../../../tokens/semantic/typescale.json';
import spaceSrc from '../../../tokens/semantic/space.json';
import shapeSrc from '../../../tokens/semantic/shape.json';
import elevationSrc from '../../../tokens/semantic/elevation.json';
import motionSrc from '../../../tokens/semantic/motion.json';
import sizeSrc from '../../../tokens/semantic/size.json';
import letterSpacingSrc from '../../../tokens/semantic/letter-spacing.json';

/** tokens/themes/*.json by theme name. */
const themeSrc = Object.fromEntries(
  Object.entries(import.meta.glob<Record<string, unknown>>('../../../tokens/themes/*.json', { eager: true, import: 'default' })).map(([path, json]) => [
    path.replace(/^.*\/|\.json$/g, ''),
    json,
  ]),
) as Record<ThemeName, Record<string, unknown>>;

/* ---------- building blocks used inside .mdx pages ---------- */

export { PageMetaContext } from './lineage';
export { ObservationNote, NoteObservation, NoteItem, NoteWords, NoteValues } from './observation';
export { LabFacts, LabStageBadge, LabTable } from './lab';
import { LabStageBadge } from './lab';
import { labEntry } from '../playground/lab';

export type Status = 'stable' | 'beta' | 'draft' | 'planned';
const statusLabel: Record<Status, string> = {
  stable: 'Stable',
  beta: 'Beta',
  draft: 'Draft',
  planned: 'Planned',
};

/** `label`: another word for the status (playground works: 試作 for draft). */
export function StatusBadge({ status, label }: { status: Status; label?: string }) {
  return <span className="doc-badge" data-status={status}>{label ?? statusLabel[status]}</span>;
}

/** Page title block. */
export function PageHeader({
  title,
  lead,
  status,
  statusLabel: badgeLabel,
  lab,
  eyebrow,
}: {
  title: string;
  lead?: ReactNode;
  status?: Status;
  statusLabel?: string;
  /** Effect / playground work: the lab stage (lab.ts) beside the title, in place of `status`. */
  lab?: string;
  /** Title set small, above content that carries the page (Principles: the thesis). Still the page's h1. */
  eyebrow?: boolean;
}) {
  return (
    <header className="doc-header">
      <h1 data-eyebrow={eyebrow || undefined}>
        {title} {lab && labEntry(lab) ? <LabStageBadge stage={labEntry(lab)!.stage} /> : status && <StatusBadge status={status} label={badgeLabel} />}
      </h1>
      {lead && <p className="doc-lead">{lead}</p>}
      <PageFacts />
    </header>
  );
}

/** Placeholder for sections not written yet. */
export function ComingSoon() {
  return (
    <div className="doc-coming-soon" role="note">
      <strong>準備中</strong>
    </div>
  );
}

/** Live example + optional source code. */
export function Preview({
  children,
  code,
  column,
  gap,
  flush,
  theme,
}: {
  children: ReactNode;
  code?: string;
  column?: boolean;
  gap?: string;
  /** No padding (full-width components). */
  flush?: boolean;
  /** Render the example in this theme (scoped to the stage). */
  theme?: ThemeName;
}) {
  const stage = (
    <div className="doc-preview__stage" data-column={column || undefined} data-flush={flush || undefined} style={gap ? { gap } : undefined}>
      {children}
    </div>
  );
  return (
    <figure className="doc-preview">
      {theme ? (
        <NatureTheme theme={theme} scope="element" className="doc-preview__theme">
          {stage}
        </NatureTheme>
      ) : (
        stage
      )}
      {code && (
        <ScrollPre className="doc-preview__code">
          <code>{code.replace(/^\n+|\s+$/g, '')}</code>
        </ScrollPre>
      )}
    </figure>
  );
}

/** Do / Don't guidance pair. A check and a cross before the words: the two read apart by shape too, not by the band's colour alone. */
export function DoDont({ do: good, dont }: { do: ReactNode; dont: ReactNode }) {
  return (
    <div className="doc-dodont">
      <div data-kind="do"><strong><span className="doc-dodont__mark" aria-hidden="true"><CheckIcon /></span>Do</strong>{good}</div>
      <div data-kind="dont"><strong><span className="doc-dodont__mark" aria-hidden="true"><CloseIcon /></span>Don't</strong>{dont}</div>
    </div>
  );
}

/** When to use / when not to use. A check and a cross head the items (the pair of Do / Don't). */
export function Usage({ use, avoid }: { use: ReactNode[]; avoid: ReactNode[] }) {
  return (
    <div className="doc-usage">
      <div data-kind="use">
        <strong>使う</strong>
        <ul>{use.map((u, i) => <li key={i}><span className="doc-usage__mark" aria-hidden="true"><CheckIcon /></span>{u}</li>)}</ul>
      </div>
      <div data-kind="avoid">
        <strong>使わない</strong>
        <ul>{avoid.map((u, i) => <li key={i}><span className="doc-usage__mark" aria-hidden="true"><CloseIcon /></span>{u}</li>)}</ul>
      </div>
    </div>
  );
}

/** Primitive section body: one note line + collapsible content. */
export function PrimitiveNote({ children, open }: { children?: ReactNode; open?: boolean }) {
  return (
    <>
      <p className="doc-muted">コンポーネント・ページで直接使わない。</p>
      {children &&
        (open ? (
          children
        ) : (
          <details className="doc-details">
            <summary>一覧</summary>
            {children}
          </details>
        ))}
    </>
  );
}

/** Name of the nearest preceding heading (for the scroll region label). */
const nearestHeading = (el: HTMLElement) => {
  for (let n: Element | null = el; n && !n.classList.contains('site-main'); n = n.parentElement) {
    for (let s = n.previousElementSibling; s; s = s.previousElementSibling) {
      if (/^H[1-6]$/.test(s.tagName)) return s.textContent ?? '';
      // a heading wrapped in its row (.doc-heading-row)
      if (s.classList.contains('doc-heading-row')) return s.querySelector('h1, h2, h3, h4, h5, h6')?.textContent ?? '';
    }
  }
  return '';
};

/** Makes `ref` a focusable, named region only while it actually scrolls horizontally.
 * Name = `kind：` + label (default: the nearest heading); a name already used on the page gets a number (landmark-unique). */
function useScrollRegion(ref: RefObject<HTMLElement | null>, label?: string, kind?: string) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (el.scrollWidth > el.clientWidth + 1) {
        el.tabIndex = 0;
        el.setAttribute('role', 'region');
        const base = `${kind ? `${kind}：` : ''}${label ?? nearestHeading(el)}`.trim();
        const same = [...document.querySelectorAll<HTMLElement>('[data-region-base]')].filter((r) => r.dataset.regionBase === base);
        el.dataset.regionBase = base;
        const n = same.includes(el) ? same.indexOf(el) : same.length;
        el.setAttribute('aria-label', `${base}${n ? `（${n + 1}）` : ''}（横スクロール）`);
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
        delete el.dataset.regionBase;
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => {
      ro.disconnect();
      delete el.dataset.regionBase;
    };
  }, [ref, label, kind]);
}

/** Horizontal scroll container (tables, palette). */
export function ScrollRegion({ className, label, children }: { className: string; label?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollRegion(ref, label);
  return <div ref={ref} className={className}>{children}</div>;
}

/** Marks the code block's box (data-more) while more code is hidden to the right: a fade at that edge (copy.css). */
function useMoreToRight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const pre = ref.current;
    const box = pre?.parentElement;
    if (!pre || !box) return;
    const sync = () => box.toggleAttribute('data-more', pre.scrollWidth - pre.clientWidth - pre.scrollLeft > 1);
    sync();
    pre.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(pre);
    return () => {
      pre.removeEventListener('scroll', sync);
      ro.disconnect();
    };
  }, [ref]);
}

/** Code block: focusable region only while it scrolls. */
function ScrollPre(props: ComponentPropsWithoutRef<'pre'>) {
  const ref = useRef<HTMLPreElement>(null);
  useScrollRegion(ref, undefined, 'コード');
  useMoreToRight(ref);
  return (
    <CodeCopy source={ref}>
      <pre ref={ref} {...props} />
    </CodeCopy>
  );
}

/** Token name with break opportunities after each hyphen (active below 1280px, see site.css). */
const breakable = (name: string) =>
  name.split(/(?<=-)(?=[^-])/).flatMap((part, i) => (i ? [<span key={i} className="doc-brk" />, part] : [part]));

/** Docs table (also used by docs/material.tsx). */
/** A cell that holds one link and nothing else (touch: the link is a 44px target, not a link inside text). */
function onlyLink(c: ReactNode): boolean {
  const parts = Children.toArray(c).filter((x) => !(typeof x === 'string' && x.trim() === ''));
  return parts.length === 1 && isValidElement<{ href?: unknown; to?: unknown }>(parts[0]) && typeof (parts[0].props.href ?? parts[0].props.to) === 'string';
}

export function DocTable({
  head,
  rows,
  className,
  stack,
  only,
  labels,
  copyHint,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  /** The rows hold token names that copy (CopyName): one line above says so (shown once per page, copy.css). */
  copyHint?: boolean;
  className?: string;
  /** SP: rows become stacked cards labelled by `head`. */
  stack?: boolean;
  /** Columns shown only on SP or only on tablet / pc, by index. */
  only?: Record<number, 'sp' | 'pc'>;
  /** SP labels when they differ from `head`. */
  labels?: string[];
}) {
  return (
    <>
    {copyHint && <CopyHint />}
    <ScrollRegion className="doc-table-wrap">
      <table className={['doc-table', className].filter(Boolean).join(' ')} data-stack={stack || undefined}>
        <thead>
          <tr>{head.map((h, i) => <th key={i} data-only={only?.[i]}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} data-only={only?.[j]} data-label={stack ? labels?.[j] ?? (typeof head[j] === 'string' ? head[j] : undefined) : undefined}>
                  <span className="doc-cell" data-link={onlyLink(c) || undefined}>{c}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollRegion>
    </>
  );
}

/** Breakpoints shown in the token tables (wide is used only by dashboard grids: GridTable). */
const bps = ['sp', 'tablet', 'pc'] as const;
const allBps = Object.keys(breakpoints) as (keyof typeof breakpoints)[];
type Responsive = Record<(typeof bps)[number], string | number>;
const isResponsive = (v: unknown): v is Responsive => !!v && typeof v === 'object' && 'sp' in v;
const px = (v: string | number) => String(v).replace('px', '');

/** "{dimension.16}" → "dimension-16" (color: "{color.300.15}" → "300-15"). */
const refName = (v: string) => {
  const path = v.replace(/[{}]/g, '').split('.');
  return path[0] === 'color' ? path.slice(1).join('-') : path.join('-');
};
type Src = { $value: string | Record<string, string> };
const srcValue = (s: Src, mode?: string) => refName(typeof s.$value === 'string' ? s.$value : s.$value[mode ?? 'sp']);

/** "a `b` c" → text with <code>. */
const withCode = (text: string) =>
  text.split(/`([^`]+)`/).map((t, i) => (i % 2 ? <code key={i}>{t}</code> : t));

/** Small reference label (primitive name). */
const Ref = ({ children }: { children: ReactNode }) => <code className="doc-ref">{children}</code>;

/** Use column cell (wraps). */
const Use = ({ children }: { children: ReactNode }) => <span className="doc-use">{children}</span>;

/** "font-size-24", "font-size-32" → "font-size-24 / 32". */
const joinRefs = (names: string[]) => {
  const prefix = names[0].replace(/[^-]+$/, '');
  return names.map((n, i) => (i ? n.slice(prefix.length) : n)).join(' / ');
};

/* ---------- primitives ---------- */

type PrimitiveGroup = 'font-size' | 'dimension' | 'radius' | 'line-height' | 'font-weight' | 'font-family' | 'duration' | 'easing' | 'letter-spacing';

/** Table of one primitive group (--nf-ref-*); `only` limits it to some keys (Grid: the max widths). */
export function PrimitiveTable({ group, only }: { group: PrimitiveGroup; only?: string[] }) {
  const entries = (Object.entries(ref[group]) as [string, unknown][]).filter(([k]) => !only || only.includes(k));
  return (
    <DocTable
      stack
      copyHint
      head={['トークン', '値']}
      rows={entries.map(([k, v]) => [
        <code className="doc-name"><CopyName name={`--nf-ref-${group}-${k}`} /></code>,
        Array.isArray(v) ? v.join(', ') : String(v),
      ])}
    />
  );
}

type ByMode = Record<Mode, string>;
type ColorSrcEntry = Src | { fill: Src; 'on-fill': Src };
const colorSrcEntries = colorSrc.color as unknown as Record<string, ColorSrcEntry>;

/** Primitive tones referenced by semantic colors ("300-15"). */
const usedTones = new Set(
  Object.values(colorSrcEntries).flatMap((e) =>
    ('fill' in e ? [e.fill, e['on-fill']] : [e]).flatMap((s) => modes.map((t) => srcValue(s, t))),
  ),
);

/** Primitive palette grid. */
export function ColorPaletteGrid() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (cssVar: string) => {
    try {
      if (!(await copyText(`var(${cssVar})`, `var(${cssVar})`))) return;
      setCopied(cssVar);
      setTimeout(() => setCopied((c) => (c === cssVar ? null : c)), 1200);
    } catch {
      /* copyText reports the failure */
    }
  };
  const palette = ref.color as unknown as Record<string, Record<number, string>>;
  return (
    <ScrollRegion className="doc-palette-wrap" label="Primitive palette">
      <div className="doc-palette" style={{ gridTemplateColumns: `40px repeat(${colorPalettes.length}, minmax(64px, 1fr))` }}>
        <span />
        {colorPalettes.map((p) => (
          <span key={p.name} className="doc-palette__head">
            {p.name}
          </span>
        ))}
        {colorTones.map((tone) => (
          <div key={tone} className="doc-palette__row">
            <span className="doc-palette__tone">{tone}</span>
            {colorPalettes.map((p) => {
              const hex = palette[p.name][tone];
              const cssVar = `--nf-ref-color-${p.name}-${tone}`;
              const isSeed = p.name === '300' && tone === 15;
              const used = usedTones.has(`${p.name}-${tone}`);
              return (
                <button
                  key={p.name}
                  type="button"
                  className="doc-swatch"
                  data-dark={tone <= 45}
                  data-seed={isSeed || undefined}
                  data-used={used || undefined}
                  style={{ background: hex }}
                  onClick={() => copy(cssVar)}
                  aria-label={`${p.name} ${tone} ${hex}${isSeed ? '紺桔梗' : ''}${used ? '（使用中）' : ''}：CSS変数をコピー`}
                  title={cssVar}
                >
                  {copied === cssVar ? 'Copied' : hex}
                  {isSeed && <span className="doc-swatch__seed">紺桔梗</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </ScrollRegion>
  );
}

/* ---------- semantic: color ---------- */

type ColorEntry = ByMode | { fill: ByMode; 'on-fill': ByMode };
/** Same value in every mode → { light, dark } shape. */
const byMode = (v: unknown) => (typeof v === 'string' ? (Object.fromEntries(modes.map((m) => [m, v])) as ByMode) : v);
const colorValues = Object.fromEntries(
  Object.entries(tokens.color).map(([k, v]) => [k, v && typeof v === 'object' && 'fill' in v ? { fill: byMode(v.fill), 'on-fill': byMode(v['on-fill']) } : byMode(v)]),
) as Record<string, ColorEntry>;
const modeLabel: Record<Mode, string> = { light: 'Light', dark: 'Dark' };

interface ColorRow {
  /** Role name, e.g. "primary". */
  role: string;
  /** Only one side of a fill / on-fill pair. */
  part?: 'fill' | 'on-fill';
  use: string;
  /** Text color: shown as "Aa" on this surface role. */
  textOn?: string;
}

const colorGroups: Record<string, ColorRow[]> = {
  surface: [
    { role: 'surface', use: 'ページ・カードの基本の面' },
    { role: 'surface-container-low', use: '面の区分（弱）・ページ背景' },
    { role: 'surface-container', use: '面の区分・無効な選択コントロール' },
    { role: 'surface-container-high', use: '強い区分' },
    { role: 'surface-overlay', use: 'ダイアログ・ポップアップの面' },
    { role: 'inverse-surface', use: '周囲と明暗を反転させる面' },
    { role: 'table-stripe', use: 'ゼブラの表の偶数行（surface より一段上）' },
    { role: 'scrim', use: 'ダイアログ背後の幕（不透明度：`--nf-opacity-scrim`）' },
  ],
  text: [
    { role: 'surface', part: 'on-fill', use: '本文・見出し・アイコン', textOn: 'surface' },
    { role: 'on-surface-variant', use: '補足文・placeholder・補助アイコン', textOn: 'surface' },
    { role: 'inverse-primary', use: 'inverse-surface 上の強調・リンク向け', textOn: 'inverse-surface' },
  ],
  border: [
    { role: 'outline', use: '入力欄・チェックボックス・Secondary ボタンの枠' },
    { role: 'outline-variant', use: '区切り線・カード・ポップアップの枠、無効状態の枠' },
    { role: 'focus-ring', use: '`:focus-visible` の outline' },
  ],
  action: [
    { role: 'primary', use: 'Primary ボタン・選択中の状態。Base = 紺桔梗 #211E55' },
    { role: 'primary-container', use: '弱い強調の面（お知らせ・バッジ）' },
    { role: 'secondary', use: 'primary に次ぐ強調・イラストの補助色' },
    { role: 'secondary-container', use: 'タグ（分類・状態）' },
    { role: 'tertiary', use: 'primary と対比させるアクセント（見出し上のラベル・数値の単位・Effect の光）' },
    { role: 'tertiary-container', use: '目立たせるタグ（新着など）' },
    { role: 'data', use: 'データの塗り（グラフの棒・達成した日・メーター）。primary より軽く。上の数字とは 4.5:1 以上' },
  ],
  status: [
    { role: 'error', use: 'エラーの文字・枠・必須マーク' },
    { role: 'error-container', use: 'エラーメッセージの面' },
    { role: 'success', use: '成功の文字・アイコン' },
    { role: 'success-container', use: '成功メッセージの面' },
    { role: 'warning', use: '警告の文字・アイコン' },
    { role: 'warning-container', use: '警告メッセージの面' },
  ],
  effect: [
    { role: 'effect-blossom', use: 'Effect の装飾：桜の淡い紅（Hanafubuki）' },
    { role: 'effect-ember', use: 'Effect の装飾：窯の灯り・熾火の橙（Komorebi の dark）' },
    { role: 'effect-sunlight', use: 'Effect の装飾：暖かい日の光（Komorebi の light）' },
  ],
  link: [
    { role: 'primary', part: 'fill', use: 'リンク（未訪問）', textOn: 'surface' },
    { role: 'link-visited', use: '訪問済みリンク', textOn: 'surface' },
  ],
};
export type ColorGroup = keyof typeof colorGroups;

const fillOf = (role: string, mode: Mode) => {
  const e = colorValues[role];
  return 'fill' in e ? e.fill[mode] : e[mode];
};

/** Rows of one color row: [css var, mode values, primitive refs]. */
function colorParts(row: ColorRow) {
  const value = colorValues[row.role];
  const src = colorSrcEntries[row.role];
  const parts: ('fill' | 'on-fill' | null)[] = 'fill' in value ? (row.part ? [row.part] : ['fill', 'on-fill']) : [null];
  return parts.map((part) => {
    const v = (part && 'fill' in value ? value[part] : value) as ByMode;
    const s = (part && 'fill' in src ? src[part] : src) as Src;
    return {
      name: `--nf-color-${row.role}${part ? `-${part}` : ''}`,
      values: modes.map((t) => ({ mode: t, hex: v[t], ref: srcValue(s, t) })),
    };
  });
}

function ColorSample({ row, mode }: { row: ColorRow; mode: Mode }) {
  const value = colorValues[row.role];
  if (row.textOn) {
    const color = row.part === 'on-fill' && 'fill' in value ? value['on-fill'][mode] : fillOf(row.role, mode);
    return (
      <span className="doc-color-sample" style={{ background: fillOf(row.textOn, mode), color }} title={modeLabel[mode]}>
        Aa
      </span>
    );
  }
  if ('fill' in value) {
    return (
      <span className="doc-color-sample" style={{ background: value.fill[mode], color: value['on-fill'][mode] }} title={modeLabel[mode]}>
        Aa
      </span>
    );
  }
  return <span className="doc-color-sample" style={{ background: value[mode] }} title={modeLabel[mode]} />;
}

/** Semantic colors of one group: sample (light / dark), use, token, value (primitive + hex).
 *  One table row per token (fill / on-fill), so a token and its values always share a row. */
export function ColorTokenTable({ group }: { group: ColorGroup }) {
  const head = ['見本（L / D）', '用途', 'トークン', '値（L ライト / D ダーク）'];
  const labels = ['見本（L / D）', '用途', 'トークン', '値（L / D）'];
  return (
    <>
    <CopyHint />
    <ScrollRegion className="doc-table-wrap">
      <table className="doc-table doc-color-table" data-stack>
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        {colorGroups[group].map((row) => {
          const parts = colorParts(row);
          return (
            <tbody key={`${row.role}-${row.part ?? ''}`} className="doc-color-group">
              {parts.map((p, i) => (
                <tr key={p.name}>
                  {i === 0 && (
                    <>
                      <td rowSpan={parts.length} data-label={labels[0]}>
                        <span className="doc-cell">
                          <span className="doc-color-samples" aria-hidden="true">
                            {modes.map((t) => <ColorSample key={t} row={row} mode={t} />)}
                          </span>
                        </span>
                      </td>
                      <td rowSpan={parts.length} data-label={labels[1]}>
                        <span className="doc-cell"><span className="doc-color-use">{withCode(row.use)}</span></span>
                      </td>
                    </>
                  )}
                  <td className="doc-color-part" data-label={labels[2]}>
                    <span className="doc-cell"><code className="doc-name"><CopyName name={p.name}>{breakable(p.name)}</CopyName></code></span>
                  </td>
                  <td className="doc-color-part" data-label={labels[3]}>
                    <span className="doc-cell">
                      <span className="doc-values">
                        {p.values.map((v) => (
                          <span key={v.mode} className="doc-value">
                            <span className="doc-nowrap">
                              {modeLabel[v.mode][0]} {v.ref}
                            </span>{' '}
                            <span className="doc-nowrap">{v.hex}</span>
                          </span>
                        ))}
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </ScrollRegion>
    </>
  );
}

/* ---------- semantic: typography ---------- */

/** SP layout: "64 / 96 / 192（SP / tablet / pc）". */
const spSizes = (values: string[]) =>
  new Set(values).size === 1 ? values[0] : `${values.join(' / ')}（SP / tablet / pc）`;

type Role = keyof typeof tokens.typescale;
const roles = Object.keys(tokens.typescale) as Role[];
const typeSrc = typescaleSrc.typescale as unknown as Record<Role, Record<'size' | 'line-height' | 'weight', Src>>;

const typeUse: Record<Role, string> = {
  'display-xl': 'トップの題（Moss）',
  'display-lg': '特大の数値（SP）',
  'display-md': 'Hero（ocean）の見出し・大きな数値',
  'display-sm': 'Hero（standard）の見出し・強調する見出し・数値',
  headline: 'ページ見出し（h1）',
  'headline-sm': '小さいページ見出し（Moss）',
  'title-xl': '大きいセクション見出し・大きな数値（Moss）',
  'title-lg': 'セクション見出し（h2）・ダイアログのタイトル',
  'title-md': '小見出し（h3）・カード見出し',
  'title-sm': 'Panel の見出し・表の強調（Moss）',
  'body-lg': 'リード文（Hero・セクションの導入）',
  'body-md': '本文・入力値・選択肢',
  'body-sm': 'フォームの補足・エラーメッセージ・注記',
  'body-xs': 'グラフの目盛り・表の注記（Moss）',
  'label-lg': 'ボタン（m）・フォームラベル・タブ・アコーディオン',
  'label-md': 'ボタン（s）',
  'label-sm': 'タグ・画像のキャプション・補足のラベル',
  'label-xs': '件数のバッジ・グラフの凡例（Moss）',
};

/** Type roles at the current breakpoint. */
export function TypescaleSamples() {
  return (
    <div className="doc-type-scale">
      {roles.map((r) => (
        <div key={r} className="doc-type-scale__row">
          <span className="doc-type-scale__meta">
            <code>{r}</code>
            <span className="doc-type-scale__use">{typeUse[r]}</span>
          </span>
          <span className={`nf-typescale-${r} doc-type-scale__sample`}>Nature Fusion 自然</span>
        </div>
      ))}
    </div>
  );
}

/** Every step of a theme, set in the theme (its own size, line height and weight). */
export function ThemeTypescaleSamples({ theme }: { theme: ThemeName }) {
  const step = themeTypescale(theme);
  return (
    <div className="doc-type-scale doc-type-scale--theme" data-theme={theme}>
      {roles.map((r) => {
        const t = step(r);
        const size = isResponsive(t.size) ? spSizes(bps.map((m) => px((t.size as Responsive)[m]))) : px(t.size as string);
        const overlap = typescaleOverlap(theme, r);
        return (
          <div key={r} className="doc-type-scale__row">
            <span className="doc-type-scale__meta">
              <code>{r}</code>
              <span className="doc-type-scale__use">
                {size} / {String(t['line-height'])} / {String(t.weight)}
              </span>
              {overlap !== '—' && <span className="doc-type-scale__use">{overlap}</span>}
            </span>
            <span className={`nf-typescale-${r} doc-type-scale__sample`}>{r.startsWith('display') ? 'Nature 自然' : 'Nature Fusion 自然'}</span>
          </div>
        );
      })}
    </div>
  );
}

export function TypescaleTable() {
  return (
    <DocTable
      stack
      only={{ 1: 'pc', 2: 'pc', 3: 'pc', 4: 'sp' }}
      head={['トークン', 'サイズ SP', 'サイズ tablet', 'サイズ pc', 'サイズ', '行間', '太さ', '参照元']}
      rows={roles.map((r) => {
        const t = tokens.typescale[r];
        const s = t.size as unknown;
        const sizes = isResponsive(s) ? bps.map((m) => px(s[m])) : bps.map(() => px(s as string));
        const src = typeSrc[r];
        const sizeRefs = [...new Set(bps.map((m) => srcValue(src.size, m)))];
        return [
          <code className="doc-name">{r}</code>,
          ...sizes,
          spSizes(sizes),
          String(t['line-height']),
          String(t.weight),
          <span className="doc-lines">
            <Ref>{joinRefs(sizeRefs)}</Ref>
            <Ref>{srcValue(src['line-height'])}</Ref>
            <Ref>{srcValue(src.weight)}</Ref>
          </span>,
        ];
      })}
    />
  );
}

/** Theme-only step: refers to another role ("{typescale.<role>.size}"). */
const fallbackRole = (r: Role) => {
  const v = typeSrc[r].size.$value;
  return typeof v === 'string' && v.startsWith('{typescale.') ? v.split('.')[1] : undefined;
};

/** Every step of a theme (theme value; Base value or the step it falls back to). */
/** A theme's typescale: Base merged with the theme's own steps. */
const themeTypescale = (theme: ThemeName) => {
  const own = ((themeTokens[theme] as { typescale?: object }).typescale ?? {}) as Partial<Record<Role, Partial<(typeof tokens.typescale)[Role]>>>;
  return (r: Role) => ({ ...tokens.typescale[r], ...own[r] });
};

/** Step with the same size above it in the list: "= 値（別名）" or "同じ大きさ（太さ・行間で区別）". */
function typescaleOverlap(theme: ThemeName, r: Role): ReactNode {
  const step = themeTypescale(theme);
  const t = step(r);
  const same = roles.slice(0, roles.indexOf(r)).find((o) => JSON.stringify(step(o).size) === JSON.stringify(t.size));
  if (!same) return '—';
  const o = step(same);
  const by = [o.weight !== t.weight && '太さ', o['line-height'] !== t['line-height'] && '行間'].filter(Boolean).join('・');
  return (
    <span>
      <code>{same}</code> と同じ{by ? `大きさ（${by}で区別）` : '値（別名）'}
    </span>
  );
}

export function ThemeTypescaleTable({ theme }: { theme: ThemeName }) {
  const label = themeDefinitions[theme].label;
  const step = themeTypescale(theme);
  const size = (v: unknown) => (isResponsive(v) ? spSizes(bps.map((m) => px(v[m]))) : px(v as string));
  return (
    <DocTable
      stack
      head={['トークン', `${label} サイズ`, '行間', '太さ', '重なり', 'Base']}
      rows={roles.map((r) => {
        const t = step(r);
        const b = tokens.typescale[r];
        const back = fallbackRole(r);
        return [
          <code className="doc-name">{r}</code>,
          size(t.size),
          String(t['line-height']),
          String(t.weight),
          typescaleOverlap(theme, r),
          back ? (
            <span>
              = <code>{back}</code>
            </span>
          ) : (
            `${size(b.size)} / ${b['line-height']} / ${b.weight}`
          ),
        ];
      })}
    />
  );
}

const letterSpacingUse: Record<string, string> = {
  tight: '大きな数値（display）',
  normal: '本文・既定',
  wide: '和文の見出し・ロゴ',
  wider: '小さなラベル（列見出し・番号）',
  widest: '英字の小見出し（大文字）',
  heading: '部品の題（Hero・Section Heading・Card・Dialog・Sheet・Header のドロワーとメニュー）。Theme ごとの値（Ocean 0.04em）',
};
const letterSpacingSrcEntries = letterSpacingSrc['letter-spacing'] as unknown as Record<string, Src>;

/** Letter spacing: sample, token, use, value, primitive. */
export function LetterSpacingTable() {
  return (
    <DocTable
      stack
      head={['見本', 'トークン', '用途', '値', '参照元']}
      rows={Object.entries(tokens['letter-spacing']).map(([name, v]) => [
        <span style={{ letterSpacing: `var(--nf-letter-spacing-${name})` }}>NATURE 自然</span>,
        <code className="doc-name">--nf-letter-spacing-{name}</code>,
        <Use>{letterSpacingUse[name]}</Use>,
        String(v),
        <Ref>{srcValue(letterSpacingSrcEntries[name])}</Ref>,
      ])}
    />
  );
}

/* ---------- semantic: space / size / shape ---------- */

const spacingSrcEntries = spaceSrc.space as unknown as Record<string, Src> & { component: Record<string, Src> };

const spacingUse: Record<string, string> = {
  '4xs': 'アイコンと文字など密着した要素の間',
  '3xs': '関連する要素の間',
  '2xs': 'リスト項目・カード内の要素の間',
  xs: '画面の左右余白・カードの内側',
  s: '要素グループの間',
  m: '見出しと前のブロックの間',
  l: 'セクションの間',
  xl: 'ページ末尾の余白・大きなセクションの間',
  '2xl': 'ヒーロー周り',
  '3xl': 'ヒーロー周り（大）',
  '4xl': 'ヒーロー周り（特大）',
};

/** Bar at half size, max 120px. */
const SpacingBar = ({ value }: { value: string }) => (
  <span className="doc-spacing-bar" style={{ width: `min(calc(${value} * 0.5), 120px)` }} aria-hidden="true" />
);

export function SpacingTable() {
  const entries = Object.entries(tokens.space).filter(([, v]) => isResponsive(v)) as [string, Responsive][];
  return (
    <DocTable
      stack
      className="doc-spacing-table"
      only={{ 3: 'pc', 4: 'pc', 5: 'pc', 6: 'sp' }}
      head={['見本', 'トークン', '用途', '値 SP', '値 tablet', '値 pc', '値', '参照元']}
      rows={entries.map(([name, v]) => [
        <SpacingBar value={`var(--nf-space-${name})`} />,
        <code className="doc-name">{breakable(`--nf-space-${name}`)}</code>,
        <Use>{spacingUse[name]}</Use>,
        ...bps.map((m) => px(v[m])),
        spSizes(bps.map((m) => px(v[m]))),
        <Ref>{joinRefs([...new Set(bps.map((m) => srcValue(spacingSrcEntries[name], m)))])}</Ref>,
      ])}
    />
  );
}

const componentSpacingUse: Record<string, string> = {
  xs: 'ラベルと入力欄の間',
  s: 'アイコンと文字の間・ボタンどうしの間',
  m: 'チェック・ラジオと文字の間',
  l: '入力欄・ボタン（s）・タブの左右内側',
  xl: 'ボタン（m）の左右内側・ダイアログの内側',
};

export function ComponentSpacingTable() {
  return (
    <DocTable
      stack
      className="doc-spacing-table"
      head={['見本', 'トークン', '用途', '値', '参照元']}
      rows={Object.entries(tokens.space.component).map(([name, v]) => [
        <SpacingBar value={v} />,
        <code className="doc-name">{breakable(`--nf-space-component-${name}`)}</code>,
        <Use>{componentSpacingUse[name]}</Use>,
        px(v),
        <Ref>{srcValue(spacingSrcEntries.component[name])}</Ref>,
      ])}
    />
  );
}

const componentSizeUse: Record<string, string> = {
  indicator: '現在ページ・選択中タブの線（Navigation・Tabs）、Panel（primary）の線',
  'control-s': '小さい操作部品の高さ（Button s・Pager・AppHeader のリンク）',
  'control-m': '操作部品の高さ（Button m・入力欄・セレクト・タブ・Dialog の閉じる）',
  'control-xs': '最小の操作部品の高さ（密な行のアイコンボタン。Moss。ほかの Theme = `control-s`）',
  'control-l': '大きい操作部品の高さ（検索欄・主な操作。Moss。ほかの Theme = `control-m`）',
  'control-item': 'リストの項目の高さ（Select の選択肢）',
  'icon-xs': 'アイコン：`label-xs`・`body-xs` の横（Moss。ほかの Theme = `icon-s`）',
  'icon-s': 'アイコン：本文・ラベルの横（Icon の size 16）',
  'icon-m': 'アイコン：操作部品の中（Icon の size 20）',
  'icon-l': 'アイコン：単独（Icon の size 24）',
  'drawer-width': 'Header のドロワーの幅',
  'dialog-width': 'Dialog の幅（既定の m。上限 = 画面幅 − 32px）',
  'hero-height': '全幅 Hero（ocean）の最小の高さ',
  'hero-max-height': '`hero-height` の上限',
  'footer-column-min': 'Footer のリンク列の最小幅（SP）',
  'card-plain-row-gap': 'Card（`plain`）を並べる行の間（Moss = `space-m`）',
  'card-padding': 'Card（`standard`）の本文の内側（Mist = 24px）',
  'banner-stack-gap': '縦に並べた Banner の間（0 = 線で分ける。Mist = `space-4xs`）',
  'calendar-error-dot-hole': 'Calendar の error の点の穴（半径に対する割合。0% = 塗りの点。Mist = 45% の輪）',
  'line-surface': '面の枠線の太さ（Alert・Card・Panel・Dialog・Select の一覧・Toast。Mist = 0）',
  'line-rule': '区切り線の太さ（Banner・Tabs・Header の下、Footer の上と著作権表示の上、Panel の footer の上。Mist = 0）',
  'control-focus-offset': '入力欄のフォーカスの輪と欄の間（Mist = 2px）',
  'field-error-icon': '入力欄のエラー文の頭の記号（0 = なし。Mist = 16px）',
  'header-gap': 'Header のロゴ・ナビ・操作の間',
  'header-actions-gap': 'Header の操作どうしの間',
  'header-button-padding': 'Header のメニュー・閉じるボタンの横の内側',
  'menu-button': 'Header のメニュー・閉じるボタンの高さ（アイコンだけのときは正方形）。押せる範囲は 48 × 48px のまま（Moss = `control-s` 28px：actions の s のボタンと同じ）',
  'footer-link-column-min': 'Footer のリンク列の最小幅（768px 以上。0 = なし。Mist = 96px）',
  'effect-glow': 'Effect：ポインター周りの光の半径',
  'effect-afterglow': 'Effect：残光の半径',
  'effect-reveal': 'Effect：ポインター周りで模様が見える範囲',
  'effect-reveal-trail': 'Effect：残光の周りで模様が見える範囲',
};

const componentSizeSrc = sizeSrc.size as unknown as Record<string, Src>;

/** One scale for every size bar (1/4); longer than the cap = cut, with a break mark. */
const SIZE_SCALE = 0.25;
const SIZE_CAP = 120;
const SizeBar = ({ px: v }: { px: number }) => {
  const w = v * SIZE_SCALE;
  return (
    <span
      className="doc-size-bar"
      data-clipped={w > SIZE_CAP || undefined}
      style={{ width: `${Math.max(1, Math.min(w, SIZE_CAP))}px` }}
      aria-hidden="true"
    />
  );
};

/** Shared component dimensions (--nf-size-*): sample, token, use, value, primitive. */
export function ComponentSizeTable() {
  return (
    <DocTable
      stack
      className="doc-spacing-table"
      head={['見本', 'トークン', '用途', '値', '参照元']}
      rows={Object.entries(tokens.size).map(([name, v]) => {
        // responsive (follows a space-* token): SP value, the larger widths after it
        const steps = typeof v === 'object' ? [...new Set(Object.values(v as Record<string, string>))] : [String(v)];
        const value = steps[0];
        const src = componentSizeSrc[name].$value as string;
        return [
          value.endsWith('px') ? <SizeBar px={parseFloat(value)} /> : <span className="doc-muted">—</span>,
          <code className="doc-name">{breakable(`--nf-size-${name}`)}</code>,
          <Use>{withCode(componentSizeUse[name])}</Use>,
          steps.map(px).join(' / '),
          src.startsWith('{') ? <Ref>{refName(src)}</Ref> : <span className="doc-muted">—</span>,
        ];
      })}
    />
  );
}

/** tokens/component/*.json: component → token → source ($value: a reference, a CSS value or a unitless number). */
const componentTokenSrc = Object.values(
  import.meta.glob<Record<string, unknown>>('../../../tokens/component/*.json', { eager: true, import: 'default' }),
).flatMap((json) =>
  Object.entries(json)
    .filter(([k]) => !k.startsWith('$'))
    .flatMap(([component, group]) =>
      Object.entries(group as Record<string, Src>)
        .filter(([k]) => !k.startsWith('$'))
        .map(([name, src]) => ({ component, name, src: src.$value as string | number })),
    ),
);
const componentTokenUse: Record<string, string> = {
  'accordion-height': 'Accordion の見出しの行の最小の高さ',
  'header-height': 'Header の帯の高さ。sticky の Header の下に来るもの（`scroll-margin-top`・Hero の上の余白）',
  'header-menu-button-min-width': 'Header の `menu="always"` のメニューボタン・閉じるボタンの最小幅（em = ラベルの文字の大きさ）',
  'header-drawer-edge': 'Header のドロワーの横に残す画面の幅（幅 = `min(size-drawer-width, 100vw − drawer-edge)`）',
  'dialog-edge': 'Dialog の周りに残す画面の幅・高さ',
  'dialog-width-s': 'Dialog の幅（`size="s"`。m = `size-dialog-width`）',
  'dialog-width-l': 'Dialog の幅（`size="l"`）',
  'date-grid-row-coarse': 'Date Grid の押せる日の行の高さ（`onPickDay` あり、`pointer: coarse`。Calendar と同じ）',
  'date-grid-ring-width': 'Date Grid の記録のない日の点線の輪の線幅（アイコンの線 regular と同値）',
  'calendar-target-coarse': 'Calendar の日の当たり判定の高さ・月の送りのボタンの大きさ（`pointer: coarse`）',
  'calendar-dot-size': 'Calendar の予定の点の直径',
  'calendar-count-size': 'Calendar の予定の件数の文字の大きさ（`eventDisplay="count"`。最小の文字の段。丸に収まらないときは点）',
  'calendar-count-gap': 'Calendar の日の数字と件数の間',
  'table-row-header-min-width': 'Table の行見出しの最小幅',
  'switch-travel': 'Switch のつまみの移動距離。溝の幅 = `size-icon-l` + travel',
  'switch-thumb-gap': 'Switch の溝の線とつまみの間',
  'tooltip-max-width': 'Tooltip の最大幅。長い文は折り返す',
  'sheet-width': 'Sheet の幅（右から。上限 = 画面幅 − `sheet-edge`）',
  'sheet-edge': 'Sheet（右）の横に残す画面の幅。下の `full` の上の隙間 = この半分',
  'sheet-bottom-max-width': 'Sheet（下）の最大幅。広い画面では中央',
  'sheet-grabber-width': 'Sheet のつまみの幅',
  'sheet-grabber-height': 'Sheet のつまみの高さ',
  'sheet-grabber-area': 'Sheet のつまみの帯の高さ（ドラッグの起点）',
  'toast-width': 'Toast の幅（768px 以上。未満は画面幅 − 両端）',
  'toast-peek': 'Toast の重なりで、後ろの1件が手前の上にのぞく量',
  'toast-beside-min-width': 'Toast を右の Sheet の横に出すときの最小幅。足りなければ Sheet のフッターの上へ',
  'sheet-sink-easing': 'Sheet の段の切り替え（半分へ）の緩急。Ocean だけ。ほかの Theme は `surface`',
  'sheet-rise-easing': 'Sheet の段の切り替え（全体へ）の緩急。Ocean だけ。ほかの Theme は `surface`',
  'anchor-nav-width': 'Anchor Nav の縦の目次の幅（pc）',
  'footer-scene-min': 'Footer（ocean・stage）の場面の高さの下限 = 帯の内容の幅 × この割合（768px 以上）',
  'footer-scene-max': 'Footer（ocean・stage）の場面の高さの上限 = 帯の内容の幅 × この割合（768px 以上）。間は、場面と帯で1画面',
  'footer-scene-compact': 'Footer（ocean・stage）の場面の高さ = 帯の内容の幅 × この割合（768px 未満）',
};

/** Component tokens (--nf-<component>-*): sample, token, use, value, source. */
export function ComponentTokenTable() {
  const values = tokens as unknown as Record<string, Record<string, string>>;
  return (
    <DocTable
      stack
      className="doc-spacing-table"
      head={['見本', 'トークン', '用途', '値', '参照元']}
      rows={componentTokenSrc.map(({ component, name, src }) => {
        const value = String(values[component][name]);
        const key = `${component}-${name}`;
        return [
          value.endsWith('px') ? <SizeBar px={parseFloat(value)} /> : <span className="doc-muted">—</span>,
          <code className="doc-name">{breakable(`--nf-${key}`)}</code>,
          <Use>{withCode(componentTokenUse[key] ?? '—')}</Use>,
          px(value),
          typeof src === 'string' && src.startsWith('{') ? <Ref>{refName(src)}</Ref> : <span className="doc-muted">—</span>,
        ];
      })}
    />
  );
}

const layerUse: Record<string, string> = {
  sticky: '画面の上に留まる帯（Header）',
  header: 'アプリのヘッダー（AppHeader の sticky）',
  overlay: 'モーダルの背後の幕（Dialog・Header のドロワー）',
  dialog: 'モーダル（Dialog・Header のドロワー）',
  popover: '操作部品から開くポップアップ（Select・Tooltip）',
};

/** Stacking order (z-index), from the bottom. */
export function LayerTable() {
  return (
    <DocTable
      head={['トークン', '用途', '値']}
      rows={Object.entries(tokens.layer)
        .sort(([, a], [, b]) => Number(a) - Number(b))
        .map(([name, v]) => [
          <code className="doc-name">{`--nf-layer-${name}`}</code>,
          <Use>{layerUse[name]}</Use>,
          String(v),
        ])}
    />
  );
}

const shapeSrcEntries = shapeSrc.shape as unknown as Record<string, Src>;
const shapeUse: Record<string, string> = {
  'corner-none': '角を丸めない面（全幅の帯・表）',
  'corner-xs': 'チェックボックス・リンクのフォーカス枠',
  'corner-s': '入力欄・セレクトのポップアップ',
  'corner-m': 'カード・カルーセル・画像',
  'corner-l': 'ダイアログ',
  'corner-full': 'ラジオ・アイコンボタン・Badge',
  card: 'カード状の枠（Card・Panel）',
  control: '入力欄・セレクト・Pager・AppHeader のリンク',
  button: 'Button',
  'menu-button': 'サイトの帯（Header・このサイトのヘッダー）のメニュー・閉じるボタン、pc 未満の検索ボタン。値は corner-m と同じ（角丸の四角）',
  inner: '枠の中の小片（Tag・チェックボックス・表・棒）',
  drawer: '画面の端から出る面（Header のドロワー・Sheet）の、ページ側の角。= corner-l',
};

export function ShapeTable() {
  return (
    <DocTable
      stack
      head={['見本', 'トークン', '用途', '値', '参照元']}
      rows={Object.entries(tokens.shape)
        .filter(([name]) => shapeUse[name])
        .map(([name, v]) => [
          <span className="doc-shape" style={{ borderRadius: v }} aria-hidden="true" />,
          <code className="doc-name">--nf-shape-{name}</code>,
          <Use>{shapeUse[name]}</Use>,
          px(v),
          <Ref>{srcValue(shapeSrcEntries[name])}</Ref>,
        ])}
    />
  );
}

/* ---------- semantic: light / elevation / motion ---------- */

const lightDef: Record<keyof typeof tokens.light, string> = {
  angle: '光の向き = 画面の上方向から左への回転（方位）。負 = 右へ。光の高さは全 Theme 共通',
  intensity: '光の強さ（0〜1）= 影の濃さ',
  softness: '光の柔らかさ = 影のぼかし',
};

/** Value of a token that may differ by mode: "L 0.35 / D 1" or one value. */
const byModeText = (v: unknown) =>
  v && typeof v === 'object' && 'light' in v
    ? modes.map((m) => `${modeLabel[m][0]} ${(v as Record<Mode, unknown>)[m]}`).join(' / ')
    : String(v);

export function LightTable() {
  return (
    <DocTable
      stack
      head={['トークン', '定義', '値（L ライト / D ダーク）']}
      labels={['トークン', '定義', '値（L / D）']}
      rows={(Object.keys(lightDef) as (keyof typeof lightDef)[]).map((name) => [
        <code className="doc-name">--nf-light-{name}</code>,
        <Use>{lightDef[name]}</Use>,
        byModeText(tokens.light[name]),
      ])}
    />
  );
}

/** One light per theme: rays along --nf-light-angle and a card with its Elevation shadow (level2), side by side. */
export function LightDirectionSample() {
  const angleOf = (t: ThemeName) => ((themeTokens[t] as { light?: { angle?: string } }).light?.angle ?? tokens.light.angle) as string;
  return (
    <div className="doc-light-row">
      {themeNames.map((t) => (
        <div key={t} className="doc-light">
          <NatureTheme theme={t} scope="element" className="doc-light__stage">
            <span className="doc-light__rays" aria-hidden="true" />
            <span className="doc-light__card" aria-hidden="true" />
          </NatureTheme>
          <span className="doc-light__label">
            {themeDefinitions[t].label} <code>{angleOf(t)}</code>
          </span>
        </div>
      ))}
    </div>
  );
}

const elevationUse: Record<string, string> = {
  level0: '面に接した状態・動きの始点 / 終点',
  level1: 'セレクトのポップアップ・メニュー',
  level2: 'ダイアログ',
};
const elevationHeights = elevationSrc.elevation as unknown as Record<string, { $value: { height: number } }>;

export function ElevationTable() {
  const entries = Object.entries(tokens.elevation) as [string, string | ByMode][];
  return (
    <DocTable
      stack
      head={['見本', 'トークン', '用途', '高さ', ...modes.map((t) => `値 ${modeLabel[t]}`)]}
      rows={entries.map(([name, v]) => [
        <span className="doc-elevation-stage" aria-hidden="true">
          <span className="doc-elevation" style={{ boxShadow: `var(--nf-elevation-${name})` }} />
        </span>,
        <code className="doc-name">--nf-elevation-{name}</code>,
        <Use>{elevationUse[name]}</Use>,
        String(elevationHeights[name].$value.height),
        ...modes.map((t) => <code className="doc-wrap">{typeof v === 'string' ? v : v[t]}</code>),
      ])}
    />
  );
}

type MotionName = keyof typeof tokens.motion;
const motionNames = Object.keys(tokens.motion) as MotionName[];
const motionLabel: Record<MotionName, string> = {
  shimmer: 'きらめき',
  surface: '浮上',
  swell: 'うねり',
  settle: '着地',
  current: '潮流',
};
const motionUse: Record<MotionName, string> = {
  shimmer: 'hover・press の色の変化',
  surface: '小さな面が現れる・持ち上がる（ポップアップ・メニュー）',
  swell: '大きな面が現れる（ダイアログ・ドロワー）',
  settle: '面が消える・元の高さに戻る',
  current: '位置・大きさ・向きの変化（タブのインジケーター・アコーディオン・矢印）',
};
type MotionField = 'duration' | 'easing' | 'distance' | 'from' | 'to';
type MotionSrc = Record<MotionName, Record<MotionField, Src>>;
const motionSrcEntries = motionSrc.motion as unknown as MotionSrc;

/** Motion field as a primitive name: "{easing.out}" → "out", "{elevation.level1}" → "level1". */
const motionRef = (src: Src | undefined, fallback: Src) => {
  const v = (src ?? fallback).$value as string;
  return /^\{/.test(v) ? v.replace(/[{}]/g, '').split('.').slice(1).join('-') : v;
};

/** Sample that plays one motion set once per press (jumps to the start, then animates to the end). */
function MotionSample({ name, theme }: { name: MotionName; theme: ThemeName }) {
  const stage = useRef<HTMLSpanElement>(null);
  const play = () => {
    const el = stage.current;
    if (!el) return;
    el.dataset.instant = '';
    delete el.dataset.on;
    void el.offsetWidth; // apply the start without a transition
    delete el.dataset.instant;
    el.dataset.on = '';
  };
  return (
    <span className="doc-motion">
      <span
        ref={stage}
        className="doc-motion__stage"
        data-motion={name}
        data-theme={theme === 'base' ? undefined : theme}
        aria-hidden="true"
      >
        <span className="doc-motion__box" />
      </span>
      <Button size="s" variant="secondary" onClick={play}>
        再生<span className="site-visually-hidden">：{name}</span>
      </Button>
    </span>
  );
}

/** Motion sets of a theme (values from its tokens/themes override, else base). */
export function MotionTable({ theme = 'base' }: { theme?: ThemeName }) {
  const over = ((themeSrc[theme]?.motion ?? {}) as Partial<MotionSrc>);
  return (
    <DocTable
      stack
      className="doc-motion-table"
      head={['見本', '名前', '用途', 'duration', 'easing', '移動距離', '高さ']}
      rows={motionNames.map((name) => {
        const f = (k: MotionField) => motionRef(over[name]?.[k], motionSrcEntries[name][k]);
        return [
          <MotionSample name={name} theme={theme} />,
          <span className="doc-lines">
            <code className="doc-name">{name}</code>
            <span>{motionLabel[name]}</span>
          </span>,
          <Use>{motionUse[name]}</Use>,
          f('duration').endsWith('ms') ? f('duration') : `${f('duration')}ms`,
          <code>{f('easing')}</code>,
          f('distance').endsWith('px') ? f('distance') : `${f('distance')}px`,
          `${f('from')} → ${f('to')}`,
        ];
      })}
    />
  );
}

/** One motion field across the themes: Base, then each theme's value (bold when it overrides). */
export function MotionThemeTable() {
  const fields: [MotionField, string][] = [
    ['duration', 'duration'],
    ['easing', 'easing'],
    ['distance', '移動距離'],
  ];
  const fmtField = (k: MotionField, v: string) => (k === 'duration' && !v.endsWith('ms') ? `${v}ms` : k === 'distance' && !v.endsWith('px') ? `${v}px` : v);
  return (
    <DocTable
      stack
      head={['名前', '項目', ...themeNames.map((t) => themeDefinitions[t].label)]}
      rows={motionNames.flatMap((name) =>
        fields.map(([k, label], i) => [
          i === 0 ? <code className="doc-name">{name}</code> : '',
          label,
          ...themeNames.map((t) => {
            const over = ((themeSrc[t]?.motion ?? {}) as Partial<MotionSrc>)[name]?.[k];
            const v = fmtField(k, motionRef(over, motionSrcEntries[name][k]));
            const node = k === 'easing' ? <code>{v}</code> : v;
            return over ? <strong>{node}</strong> : node;
          }),
        ]),
      )}
    />
  );
}

/* ---------- motion: the physics of each Theme's medium (words here, values from the tokens) ---------- */

const mediumThemes = ['base', 'ocean', 'moss', 'mist'] as const;
const medium: Record<(typeof mediumThemes)[number], { label: string; what: string }> = {
  base: { label: '空気', what: '軽く、抵抗が小さい。落ちるものは速くなり続ける' },
  ocean: { label: '水', what: '重く、粘る。浮力で行き過ぎ、すぐ一定の速さになる' },
  moss: { label: '地面', what: '支えがあり、摩擦がある。高さはわずかで、すぐ止まる' },
  mist: { label: '霧', what: '空気の中に留まり、ほとんど動かない。変わるのはわずかな高さと濃さ' },
};
const mediumPhysics: Record<MotionName, Record<(typeof mediumThemes)[number], string>> = {
  shimmer: { base: '光が一瞬だけ照り返す', ocean: '揺れる水面で、光が長く残る', moss: '湿った葉が、短く照る', mist: '霧の粒で、光が一度にじむ' },
  surface: { base: '持ち上がり、空気の抵抗で止まる', ocean: '浮力で行き過ぎ、沈み戻る', moss: '支えから少し離れるだけ', mist: '2px だけ持ち上がり、影がわずかに濃くなる' },
  swell: { base: '風に押された面が、寄って止まる', ocean: '大きな水の塊が、ゆっくり持ち上がる', moss: '低い起伏が、短く寄る', mist: '面がわずかに寄って止まる' },
  settle: { base: '落ちるほど速くなる（重力）', ocean: 'すぐ一定の速さになる（終端速度）', moss: '地面の上で、わずかに沈む', mist: '低く溜まったまま、わずかに沈む' },
  current: { base: '風に運ばれ、始めと終わりが緩やか', ocean: '潮に運ばれ、長く緩やか', moss: '滑り出し、摩擦で一定に遅くなって止まる', mist: '空気に浮かぶ。時間と緩急は空気（Base）と同じ' },
};
/** 5 motion names × the Themes, as the physics of each Theme's medium (air, water, ground, mist). */
export function MediumTable() {
  const value = (t: ThemeName, name: MotionName, k: MotionField) =>
    motionRef(((themeSrc[t]?.motion ?? {}) as Partial<MotionSrc>)[name]?.[k], motionSrcEntries[name][k]);
  return (
    <DocTable
      stack
      className="doc-medium-table"
      head={[
        '動き',
        ...mediumThemes.map((t) => (
          <span key={t} className="doc-lines">
            <RouterLink to={`/themes/${t}#由来`}>
              {themeDefinitions[t].label}（{medium[t].label}）
            </RouterLink>
            <span className="doc-medium-table__what">{medium[t].what}</span>
          </span>
        )),
      ]}
      labels={['動き', ...mediumThemes.map((t) => `${themeDefinitions[t].label}（${medium[t].label}）`)]}
      rows={[
        ...motionNames.map((name) => [
          <span className="doc-lines">
            <code className="doc-name">{name}</code>
            <span>{motionLabel[name]}</span>
          </span>,
          ...mediumThemes.map((t) => {
            const duration = value(t, name, 'duration');
            const easing = value(t, name, 'easing');
            const distance = value(t, name, 'distance');
            return (
              <span className="doc-lines">
                <span>{mediumPhysics[name][t]}</span>
                <span>
                  {duration.endsWith('ms') ? duration : `${duration}ms`}・
                  <code>{easing}</code>
                  {distance === '0px' ? '' : `・${distance.endsWith('px') ? distance : `${distance}px`}`}
                </span>
              </span>
            );
          }),
        ]),
      ]}
    />
  );
}

/* ---------- semantic: grid ---------- */

const gridDef: Record<keyof typeof tokens.grid, string> = {
  columns: '列数',
  gutter: '列の間（溝）',
  margin: '左右の余白',
  'max-width': '内容の最大幅（余白を除く）',
  offset: '2本目の軸の前に空ける列の数（0 = 軸は1本）',
};

const bpText = (v: unknown) => (isResponsive(v) ? bps.map((b) => px(v[b])) : bps.map(() => px(v as string)));

export function GridTable({ theme = 'base' }: { theme?: ThemeName }) {
  const values = { ...tokens.grid, ...((themeTokens[theme] as { grid?: object }).grid ?? {}) } as Record<string, unknown>;
  return (
    <DocTable
      stack
      only={{ 2: 'pc', 3: 'pc', 4: 'pc', 5: 'pc', 6: 'sp' }}
      head={['トークン', '定義', '値 SP', '値 tablet', '値 pc', '値 wide', '値']}
      rows={(Object.keys(gridDef) as (keyof typeof gridDef)[]).map((name) => {
        const raw = values[name];
        const v = isResponsive(raw) ? allBps.map((b) => px((raw as Record<string, string | number>)[b])) : allBps.map(() => px(raw as string));
        return [<code className="doc-name">--nf-grid-{name}</code>, <Use>{gridDef[name]}</Use>, ...v, spSizes(v)];
      })}
    />
  );
}

/** Column overlay at the current breakpoint. */
export function GridDemo() {
  return (
    <figure className="doc-grid-figure">
      <div className="nf-container doc-grid-demo" aria-hidden="true">
        <div className="doc-grid-demo__inner">
          <div className="nf-grid doc-grid-demo__cols">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="nf-col-span-1">{i + 1}</span>
            ))}
          </div>
          <div className="nf-grid doc-grid-demo__items">
            <span className="nf-col-span-4 nf-col-span-tablet-5 nf-col-span-pc-8">4 / 5 / 8</span>
            <span className="nf-col-span-4 nf-col-span-tablet-3 nf-col-span-pc-4">4 / 3 / 4</span>
            <span className="nf-col-span-2 nf-col-span-tablet-4 nf-col-span-pc-6">2 / 4 / 6</span>
            <span className="nf-col-span-2 nf-col-span-tablet-4 nf-col-span-pc-6">2 / 4 / 6</span>
          </div>
        </div>
      </div>
      <figcaption className="doc-grid-legend">
        <span><i data-kind="column" />列（番号 = 列）</span>
        <span><i data-kind="gutter" />溝</span>
        <span><i data-kind="margin" />左右の余白</span>
        <span><i data-kind="item" />要素（SP / tablet / pc の列数）</span>
      </figcaption>
    </figure>
  );
}

/* ---------- themes ---------- */

const themeScene: Record<ThemeName, string> = {
  base: '—',
  moss: '地面に近く、小さく、密度の高い苔',
  ocean: 'クジラが泳ぐ、大きく冷たい海',
  mist: '霧に包まれた、灰色の庭',
};

/** Themes overview: the order of the left list (Base · Ocean · Moss · Mist), so the table, 「並べて見る」 and 「6分野の比較」 read in one order. */
export function ThemeTable() {
  return (
    <DocTable
      stack
      head={['Theme', '情景', '対応 Mode', '指定']}
      rows={compareOrder.map((name) => [
        <span className="doc-lines">
          <code className="doc-name">{name}</code>
          <span>{themeDefinitions[name].label}</span>
        </span>,
        <Use>{themeScene[name]}</Use>,
        themeModes[name].join(' / '),
        name === 'base' ? <span>なし</span> : <code>data-theme="{name}"</code>,
      ])}
    />
  );
}

/* ---------- Themes: the six fields side by side (values from the tokens and defineTheme) ---------- */

/** Theme pages' order: the left list's (Base, then Ocean — the first Theme with its own scene — Moss, Mist). */
const compareOrder = ['base', 'ocean', 'moss', 'mist'] as const satisfies readonly ThemeName[];
/** A theme's resolved value at `path` (its override, else the semantic token). */
const themeValue = (t: ThemeName, path: string[]) => at(themeTokens[t], path) ?? at(tokens, path);
/** One value as text: by mode ("light 86% / dark 80%") when the theme has both and they differ; pc for responsive. */
const compareText = (t: ThemeName, v: unknown): string => {
  if (v && typeof v === 'object' && 'pc' in v) return compareText(t, (v as Responsive).pc);
  if (v && typeof v === 'object' && ('light' in v || 'dark' in v)) {
    const byMode = (themeModes[t] as readonly Mode[]).map((m) => [m, compareText(t, (v as Record<Mode, unknown>)[m])] as const);
    return new Set(byMode.map(([, x]) => x)).size === 1 ? byMode[0][1] : byMode.map(([m, x]) => `${m} ${x}`).join(' / ');
  }
  const s = String(v);
  return s === '9999px' ? '全丸' : s.replace(/px$/, '');
};
const compareMotion = (t: ThemeName, name: MotionName) => {
  const over = ((themeSrc[t]?.motion ?? {}) as Partial<MotionSrc>)[name];
  const f = (k: MotionField) => motionRef(over?.[k], motionSrcEntries[name][k]);
  const distance = f('distance').replace(/px$/, '');
  return (
    <>
      {f('duration')}ms・<code>{f('easing')}</code>
      {distance === '0' ? '' : `・${distance}px`}
    </>
  );
};
/** Extra links per theme (not a token): Moss's component set. */
const compareKit: Partial<Record<ThemeName, ReactNode>> = {
  moss: (
    <>
      部品セット = <RouterLink to="/dashboard/overview">Dashboard</RouterLink>
    </>
  ),
};

/** Themes overview「6分野の比較」: every cell from the tokens (themeTokens / tokens) and the theme definitions. */
export function ThemeCompareTable() {
  const join = (t: ThemeName, paths: string[][]) => paths.map((p) => compareText(t, themeValue(t, p))).join('・');
  const rows: [string, (t: ThemeName) => ReactNode][] = [
    ['文字：本文', (t) => `${compareText(t, themeValue(t, ['typescale', 'body-md', 'size']))}px`],
    ['文字：見出し（headline・pc）', (t) => `${compareText(t, themeValue(t, ['typescale', 'headline', 'size']))}px`],
    ['文字：display-lg（pc）', (t) => `${compareText(t, themeValue(t, ['typescale', 'display-lg', 'size']))}px`],
    [
      '文字：見出しの字間・組み',
      (t) => (
        <>
          {compareText(t, themeValue(t, ['letter-spacing', 'heading'])).replace(/^0em$/, '0')}・<code>{compareText(t, themeValue(t, ['font-feature', 'heading']))}</code>
        </>
      ),
    ],
    ['形：card・corner-l・control・button・drawer', (t) => join(t, ['card', 'corner-l', 'control', 'button', 'drawer'].map((k) => ['shape', k]))],
    ['動き：swell', (t) => compareMotion(t, 'swell')],
    ['動き：surface', (t) => compareMotion(t, 'surface')],
    ['動き：current', (t) => compareMotion(t, 'current')],
    ['素材：ぼかし・不透明度', (t) => `${compareText(t, themeValue(t, ['material', 'blur']))}px・${compareText(t, themeValue(t, ['material', 'opacity']))}`],
    ['素材：光の向き・強さ', (t) => `${compareText(t, themeValue(t, ['light', 'angle']))}・${compareText(t, themeValue(t, ['light', 'intensity']))}`],
    [
      '既定の部品',
      (t) => {
        const set = Object.entries(themeDefinitions[t].components);
        const groups = new Map<string, string[]>();
        for (const [c, v] of set) groups.set(String(v), [...(groups.get(String(v)) ?? []), c]);
        return (
          <>
            {set.length
              ? join_(
                  [...groups].map(([v, cs]) => (
                    <span key={v}>
                      {cs.join('・')} = <code>{v}</code>
                    </span>
                  )),
                  '、',
                )
              : <>すべて <code>standard</code></>}
            {compareKit[t] && <>、{compareKit[t]}</>}
          </>
        );
      },
    ],
    [
      'Effect',
      (t) => {
        const def = themeDefinitions[t];
        if (!def.effect) return 'なし';
        const link = <RouterLink to={`/effects/${def.effect}`}>{getEffectDefinition(def.effect)?.title ?? def.effect}</RouterLink>;
        // a link alone: the cell makes it a full-size target (DocTable onlyLink)
        if (def.effectModes.length === themeModes[t].length) return link;
        return (
          <>
            {link}（{def.effectModes.join(' / ')} のみ。<RouterLink to={`/themes/${t}#由来`}>由来</RouterLink>）
          </>
        );
      },
    ],
  ];
  return (
    <DocTable
      stack
      head={[
        '分野',
        ...compareOrder.map((t) => (
          <RouterLink key={t} to={`/themes/${t}`}>
            {themeDefinitions[t].label}
          </RouterLink>
        )),
      ]}
      labels={['分野', ...compareOrder.map((t) => themeDefinitions[t].label)]}
      rows={rows.map(([label, cell]) => [label, ...compareOrder.map((t) => cell(t))])}
    />
  );
}
const join_ = (items: ReactNode[], sep: string): ReactNode[] => items.flatMap((el, i) => (i ? [sep, el] : [el]));

type Tree = { [k: string]: unknown };
/** Leaves of a raw value tree; { sp, tablet, pc } / { light, dark } objects are values. */
const flatten = (o: unknown, path: string[] = []): { path: string[]; value: unknown }[] =>
  o && typeof o === 'object' && !isResponsive(o) && !('light' in o)
    ? Object.entries(o as Tree).flatMap(([k, v]) => flatten(v, [...path, k]))
    : [{ path, value: o }];
const at = (o: unknown, path: string[]) => path.reduce<unknown>((x, k) => (x as Tree | undefined)?.[k], o);
const valueText = (v: unknown, mode: Mode) => {
  if (v && typeof v === 'object' && mode in v) return valueText((v as Record<Mode, unknown>)[mode], mode);
  if (isResponsive(v)) return bps.map((b) => px(v[b])).join(' / ');
  return String(v);
};
/** "{color.250.5}" → "250-5" from a theme / semantic source tree. */
const srcRef = (tree: unknown, path: string[], mode: Mode) => {
  const node = at(tree, path) as Src | undefined;
  if (!node?.$value) return undefined;
  const v = typeof node.$value === 'string' ? node.$value : node.$value[mode];
  return typeof v === 'string' && v.startsWith('{') ? refName(v) : undefined;
};

/** Tokens a theme changes in one group: token, base value, theme value. scope = one of the theme's scope modes (themeScopeModes): base and the theme in that mode. */
export function ThemeTokenTable({
  theme,
  group,
  scope,
}: {
  theme: ThemeName;
  group: 'color' | 'light' | 'elevation' | 'motion' | 'grid' | 'typescale' | 'space' | 'rhythm' | 'shape' | 'size' | 'letter-spacing' | 'font-feature';
  scope?: Mode;
}) {
  const scopeTree = scope ? ((themeScopeTokens as Partial<Record<ThemeName, Partial<Record<Mode, Tree>>>>)[theme]?.[scope]) : undefined;
  if (scope && !scopeTree) throw new Error(`ThemeTokenTable: ${theme} has no scope mode ${scope}`);
  const themeModeList = scope ? [scope] : (themeModes[theme] as readonly Mode[]);
  const mode = themeModeList[0];
  const label = scope ? `${themeDefinitions[theme].label}（${modeLabel[scope]}）` : themeDefinitions[theme].label;
  const rows = flatten((scopeTree ?? (themeTokens[theme] as Tree))[group]).filter((r) => r.path.length);
  const isColor = group === 'color';
  // Several modes and the group changes by mode: one column per mode (no base column)
  const byMode = themeModeList.length > 1 && rows.some((r) => !!r.value && typeof r.value === 'object' && mode in (r.value as object));
  if (byMode) {
    const modeCell = (v: unknown, m: Mode, ref?: string) => (
      <span className="doc-theme-value">
        {isColor && <span className="doc-color-sample" style={{ background: valueText(v, m) }} aria-hidden="true" />}
        <code className="doc-wrap">{[ref, valueText(v, m)].filter(Boolean).join(' ')}</code>
      </span>
    );
    return (
      <DocTable
        stack
        copyHint
        head={['トークン', ...themeModeList.map((m) => `${label}（${modeLabel[m]}）`)]}
        rows={rows.map(({ path, value }) => {
          const full = [group, ...path];
          return [
            <code className="doc-name"><CopyName name={`--nf-${full.join('-')}`}>{breakable(`--nf-${full.join('-')}`)}</CopyName></code>,
            ...themeModeList.map((m) => modeCell(value, m, isColor ? srcRef(themeSrc[theme], full, m) : undefined)),
          ];
        })}
      />
    );
  }
  const cell = (v: unknown, ref?: string) => (
    <span className="doc-theme-value">
      {isColor && <span className="doc-color-sample" style={{ background: valueText(v, mode) }} aria-hidden="true" />}
      <code className="doc-wrap">{[ref, valueText(v, mode)].filter(Boolean).join(' ')}</code>
    </span>
  );
  return (
    <DocTable
      stack
      copyHint
      head={['トークン', `Base（${modeLabel[mode]}）`, label]}
      rows={rows.map(({ path, value }) => {
        const full = [group, ...path];
        const baseRef = isColor ? srcRef(colorSrc, full, mode) : undefined;
        const themeRef = isColor ? srcRef(themeSrc[theme], full, mode) : undefined;
        return [
          <code className="doc-name"><CopyName name={`--nf-${full.join('-')}`}>{breakable(`--nf-${full.join('-')}`)}</CopyName></code>,
          cell(at(tokens, full), baseRef),
          cell(value, themeRef),
        ];
      })}
    />
  );
}

export function BreakpointTable() {
  const entries = Object.entries(breakpoints);
  return (
    <DocTable
      stack
      head={['ブレイクポイント', '範囲']}
      rows={entries.map(([mode, min], i) => {
        const next = entries[i + 1]?.[1];
        return [<code>{mode}</code>, next ? `${min} 〜 ${parseInt(next) - 1}px` : `${min} 〜`];
      })}
    />
  );
}

/* ---------- styling for plain markdown inside .mdx ---------- */

/** Markdown table: labels each cell with its column head for the SP stacked layout. */
/* ---------- effects ---------- */

const paramType = (p: ParamSpec) =>
  p.type === 'range' ? 'number' : p.type === 'role' ? p.options.map((o) => `'${o}'`).join(' | ') : p.type === 'motion' ? 'MotionName' : 'boolean';
const paramRange = (p: ParamSpec) => (p.type === 'range' ? `${p.min}〜${p.max}${p.unit ?? ''}` : '—');
const effectDef = (name: string) => {
  const def = getEffectDefinition(name);
  if (!def) throw new Error(`Unknown effect: ${name}`);
  return def;
};

/** Props of a named effect, from its params schema (+ the common props). */
export function EffectParamsTable({ name }: { name: string }) {
  const def = effectDef(name);
  const rows: ReactNode[][] = Object.entries(def.params).map(([key, p]) => [
    <code>{key}</code>,
    <code className={paramType(p).includes(' ') ? 'doc-wrap' : undefined}>{paramType(p)}</code>,
    <code>{typeof p.default === 'string' ? `'${p.default}'` : String(p.default)}</code>,
    paramRange(p),
    p.label,
  ]);
  rows.push(
    [<code>allowTouch</code>, <code>boolean</code>, <code>false</code>, '—', 'タッチ端末でも動かす（Playground 用）'],
    [<code>allowReducedMotion</code>, <code>boolean</code>, <code>false</code>, '—', '動きを減らす設定でも動かす（Playground 用）'],
    [<code>demo</code>, <code>boolean</code>, <code>false</code>, '—', '仮のポインタがゆっくり動く。実際のポインタは無視（見本用）'],
    [<code>still</code>, <code>boolean</code>, <code>false</code>, '—', '静止した1フレーム（見本用。動きを減らす設定でも表示）'],
    [<code>className</code>, <code>string</code>, '—', '—', ''],
  );
  return <DocTable head={['Prop', 'Type', 'Default', '範囲', 'Description']} rows={rows} stack />;
}

/** Presets of a named effect. */
export function EffectPresetsTable({ name }: { name: string }) {
  const def = effectDef(name);
  const rows = def.presets.map((p) => [
    p.label,
    <code>{p.id}</code>,
    Object.keys(p.values).length ? (
      <code className="doc-wrap">
        {Object.entries(p.values)
          .map(([k, v]) => `${k}=${typeof v === 'string' ? `'${v}'` : v}`)
          .join(' ')}
      </code>
    ) : (
      '既定値'
    ),
  ]);
  return <DocTable head={['プリセット', 'id', '値']} rows={rows} stack />;
}

/** Link to the playground with this effect on the stage. */
export function PlaygroundLink({ name }: { name: string }) {
  return (
    <p className="doc-playground-link">
      <RouterLink to={`/playground?e0=${effectDef(name).name}`}>Playground で試す →</RouterLink>
    </p>
  );
}

/** Lead (on-surface-variant) on the Hero background, with the effect (defaults) at its strongest. */
export function EffectContrastTable({ name }: { name: string }) {
  const def = effectDef(name);
  const rows: ReactNode[][] = [];
  for (const theme of themeNames) {
    for (const mode of modesOf(theme)) {
      const r = effectTextContrast(layersOf(def, {}, mode), '--nf-color-on-surface-variant', '--nf-color-surface-container-low-fill', theme, mode);
      rows.push([`${themeDefinitions[theme].label} ${mode}`, fmt(r.base), fmt(r.column), fmt(r.visibility)]);
    }
  }
  return <DocTable head={['Theme・Mode', 'Effect なし', '本文の列（15%）', 'Effect の見え方（基準の対象外）']} rows={rows} stack />;
}

function MdxTable(props: ComponentPropsWithoutRef<'table'>) {
  const ref = useRef<HTMLTableElement>(null);
  useLayoutEffect(() => {
    const table = ref.current;
    if (!table) return;
    const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent ?? '');
    table.querySelectorAll('tbody tr').forEach((tr) =>
      [...tr.children].forEach((td, i) => td.setAttribute('data-label', heads[i] ?? '')),
    );
  });
  return (
    <ScrollRegion className="doc-table-wrap">
      <table ref={ref} className="doc-table" data-stack {...props} />
    </ScrollRegion>
  );
}

/** Plain text of heading children (for the anchor's name). */
const plainText = (node: ReactNode): string =>
  typeof node === 'string' || typeof node === 'number'
    ? String(node)
    : Array.isArray(node)
      ? node.map(plainText).join('')
      : node && typeof node === 'object' && 'props' in node
        ? plainText((node.props as { children?: ReactNode }).children)
        : '';

/** h2 / h3 of a page: id from the MDX plugin (site/remarkHeadingIds.ts) + "#" link to the section. */
/** h2「原則 N　題」(principles page) → eyebrow "Principle 0N" above the title. The id stays the heading's text. */
function principleHeading(tag: 'h2' | 'h3', children: ReactNode) {
  const m = tag === 'h2' && typeof children === 'string' ? children.match(/^原則 (\d)\u3000(.+)$/) : null;
  if (!m) return children;
  return (
    <>
      <span className="doc-heading__eyebrow" lang="en" aria-hidden="true">
        Principle {m[1].padStart(2, '0')}
      </span>
      <span className="site-visually-hidden">原則 {m[1]}　</span>
      {m[2]}
    </>
  );
}

function DocHeading({ as: Tag, id, children, ...props }: ComponentPropsWithoutRef<'h2'> & { as: 'h2' | 'h3' }) {
  useHashTarget(id);
  // the "#" link sits after the heading (not inside it): the heading's name stays its text
  return (
    <div className="doc-heading-row" data-level={Tag}>
      <Tag id={id} className="doc-heading" {...props}>
        {principleHeading(Tag, children)}
      </Tag>
      {id && (
        <a className="doc-heading__anchor" href={`#${id}`} aria-label={`「${plainText(children)}」へのリンク`}>
          #
        </a>
      )}
    </div>
  );
}

/** Inline code in a table cell: a phrase (spaces or Japanese) wraps; a single name stays on one line. */
function wrapLongCode(child: ReactNode) {
  if (!isValidElement<{ children?: unknown; className?: string }>(child) || child.type !== 'code') return child;
  const text = child.props.children;
  return typeof text === 'string' && /[\s\u3000-\u9fff]/.test(text) ? cloneElement(child, { className: 'doc-wrap' }) : child;
}

/** Links of a page: site pages through the router (view transition), others (files, #heading, other sites) as written. */
function MdxLink({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  const internal = href.startsWith('/') && !href.startsWith('//') && !/\.[a-z0-9]+($|#|\?)/i.test(href.split('/').pop() ?? '');
  return internal ? <RouterLink to={href} viewTransition {...props} /> : <a href={href} {...props} />;
}

/**
 * 「由来：値 ← [出典「言葉」](…) → `token`、…」of a component page: one item per line below 768px, and no line
 * starts with「→」or breaks a token (the「value ←」,「link →」and the token stay whole).
 */
function OriginLine({ children }: { children: ReactNode[] }) {
  const parts = Children.toArray(children);
  const items: ReactNode[][] = [[]];
  parts.forEach((part, i) => {
    if (typeof part !== 'string') return items[items.length - 1].push(part);
    const pieces = (i === 0 ? part.replace(/^由来：/, '') : part).split('、');
    pieces.forEach((piece, j) => {
      if (j > 0) items.push([]);
      if (piece) items[items.length - 1].push(piece);
    });
  });
  // each item: value nodes (ending with「 ← 」), link, 「 → 」, tokens (joined by「・」)
  const arrowAt = (it: ReactNode[]) => it.map((n) => typeof n === 'string' && n.trim() === '→').lastIndexOf(true);
  const whole = items.every((it) => {
    const k = arrowAt(it);
    return k >= 2 && k < it.length - 1 && typeof it[k - 2] === 'string';
  });
  if (!whole) return <p>{children}</p>;
  return (
    <p className="doc-origin">
      {items.map((it, i) => {
        const k = arrowAt(it);
        const value = it.slice(0, k - 1);
        const last = value.length - 1;
        value[last] = (value[last] as string).trimEnd();
        if (typeof value[0] === 'string') value[0] = value[0].trimStart();
        const [first, ...rest] = it.slice(k + 1);
        return (
          <span key={i} className="doc-origin__item">
            {i === 0 && '由来：'}
            <span className="doc-origin__keep">{value}</span>{' '}
            <span className="doc-origin__keep doc-origin__src">
              {it[k - 1]}
              {'\u00a0→'}
            </span>{' '}
            {/* tokens: each whole (inline-block code); a long list breaks after「・」 */}
            {first}
            {rest.map((n, j) => (typeof n === 'string' ? <Fragment key={j}>{n}<wbr /></Fragment> : <Fragment key={j}>{n}</Fragment>))}
            {i < items.length - 1 && '、'}
          </span>
        );
      })}
    </p>
  );
}

export const mdxComponents: MDXComponents = {
  a: MdxLink,
  p: ({ children, ...props }) => {
    const first = Children.toArray(children)[0];
    return typeof first === 'string' && first.startsWith('由来：') ? <OriginLine>{Children.toArray(children)}</OriginLine> : <p {...props}>{children}</p>;
  },
  h2: (props) => <DocHeading as="h2" {...props} />,
  h3: (props) => <DocHeading as="h3" {...props} />,
  table: MdxTable,
  pre: (props) => <ScrollPre {...props} />,
  td: ({ children, ...props }) => (
    <td {...props}>
      <span className="doc-cell" data-link={onlyLink(children) || undefined}>{Children.map(children, wrapLongCode)}</span>
    </td>
  ),
};

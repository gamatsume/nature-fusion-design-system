import { useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode, type RefObject } from 'react';
import type { MDXComponents } from 'mdx/types';
import { Link as RouterLink, useLocation } from 'react-router';
import { breakpoints, colorPalettes, colorTones, ref, modes, themeModes, themeNames, themeTokens, tokens, type Mode, type ThemeName } from '@nf/tokens';
import { NatureTheme, themeDefinitions } from '@nf/themes';
import { Button } from '@nf/components/Button';
import { getEffectDefinition, type ParamSpec } from '@nf/effects';
import { Lineage, PageFacts } from './lineage';
import type { PageMeta } from '../nav';
import { effectTextContrast, fmt, layersOf, modesOf } from './effectContrast';
// Token sources: used only to show which primitive each semantic token refers to.
import colorSrc from '../../../tokens/semantic/color.json';
import typescaleSrc from '../../../tokens/semantic/typescale.json';
import spacingSrc from '../../../tokens/semantic/spacing.json';
import shapeSrc from '../../../tokens/semantic/shape.json';
import elevationSrc from '../../../tokens/semantic/elevation.json';
import motionSrc from '../../../tokens/semantic/motion.json';
import componentSrc from '../../../tokens/semantic/component.json';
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
export { ObservationNote, NoteObservation, NoteWords, NoteValues } from './observation';

export type Status = 'stable' | 'beta' | 'draft' | 'planned';
const statusLabel: Record<Status, string> = {
  stable: 'Stable',
  beta: 'Beta',
  draft: 'Draft',
  planned: 'Planned',
};

export function StatusBadge({ status }: { status: Status }) {
  return <span className="doc-badge" data-status={status}>{statusLabel[status]}</span>;
}

/** Page title block. */
export function PageHeader({
  title,
  lead,
  status,
  meta,
  eyebrow,
}: {
  title: string;
  lead?: ReactNode;
  status?: Status;
  meta?: Partial<PageMeta>;
  /** Title set small, above content that carries the page (Principles: the thesis). Still the page's h1. */
  eyebrow?: boolean;
}) {
  return (
    <header className="doc-header">
      <h1 data-eyebrow={eyebrow || undefined}>
        {title} {status && <StatusBadge status={status} />}
      </h1>
      {lead && <p className="doc-lead">{lead}</p>}
      <PageFacts />
      <Lineage meta={meta} />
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

/** Do / Don't guidance pair. */
export function DoDont({ do: good, dont }: { do: ReactNode; dont: ReactNode }) {
  return (
    <div className="doc-dodont">
      <div data-kind="do"><strong>Do</strong>{good}</div>
      <div data-kind="dont"><strong>Don't</strong>{dont}</div>
    </div>
  );
}

/** When to use / when not to use. */
export function Usage({ use, avoid }: { use: ReactNode[]; avoid: ReactNode[] }) {
  return (
    <div className="doc-usage">
      <div data-kind="use">
        <strong>使う</strong>
        <ul>{use.map((u, i) => <li key={i}><span className="doc-usage__mark" aria-hidden="true">✓</span>{u}</li>)}</ul>
      </div>
      <div data-kind="avoid">
        <strong>使わない</strong>
        <ul>{avoid.map((u, i) => <li key={i}><span className="doc-usage__mark" aria-hidden="true">–</span>{u}</li>)}</ul>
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
    for (let s = n.previousElementSibling; s; s = s.previousElementSibling)
      if (/^H[1-6]$/.test(s.tagName)) return s.textContent ?? '';
  }
  return '';
};

/** Makes `ref` a focusable, named region only while it actually scrolls horizontally. */
function useScrollRegion(ref: RefObject<HTMLElement | null>, label?: string) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (el.scrollWidth > el.clientWidth + 1) {
        el.tabIndex = 0;
        el.setAttribute('role', 'region');
        el.setAttribute('aria-label', `${label ?? nearestHeading(el)}（横スクロール）`.trim());
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [ref, label]);
}

/** Horizontal scroll container (tables, palette). */
export function ScrollRegion({ className, label, children }: { className: string; label?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollRegion(ref, label);
  return <div ref={ref} className={className}>{children}</div>;
}

/** Code block: focusable region only while it scrolls. */
function ScrollPre(props: ComponentPropsWithoutRef<'pre'>) {
  const ref = useRef<HTMLPreElement>(null);
  useScrollRegion(ref, 'コード');
  return <pre ref={ref} {...props} />;
}

/** Token name with break opportunities after each hyphen (active below 1280px, see site.css). */
const breakable = (name: string) =>
  name.split(/(?<=-)(?=[^-])/).flatMap((part, i) => (i ? [<span key={i} className="doc-brk" />, part] : [part]));

function Table({
  head,
  rows,
  className,
  stack,
  only,
  labels,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  className?: string;
  /** SP: rows become stacked cards labelled by `head`. */
  stack?: boolean;
  /** Columns shown only on SP or only on tablet / pc, by index. */
  only?: Record<number, 'sp' | 'pc'>;
  /** SP labels when they differ from `head`. */
  labels?: string[];
}) {
  return (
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
                  <span className="doc-cell">{c}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollRegion>
  );
}

/** Breakpoints shown in the token tables (wide is used only by dashboard grids: GridTable). */
const bps = ['sp', 'tablet', 'pc'] as const;
const allBps = Object.keys(breakpoints) as (keyof typeof breakpoints)[];
type Responsive = Record<(typeof bps)[number], string | number>;
const isResponsive = (v: unknown): v is Responsive => !!v && typeof v === 'object' && 'sp' in v;
const px = (v: string | number) => String(v).replace('px', '');

/** "{spacing.16}" → "spacing-16" (color: "{color.300.15}" → "300-15"). */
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

type PrimitiveGroup = 'font-size' | 'spacing' | 'radius' | 'line-height' | 'font-weight' | 'font-family' | 'duration' | 'easing' | 'size' | 'letter-spacing';

/** Table of one primitive group (--nf-ref-*). */
export function PrimitiveTable({ group }: { group: PrimitiveGroup }) {
  const entries = Object.entries(ref[group]) as [string, unknown][];
  return (
    <Table
      stack
      head={['トークン', '値']}
      rows={entries.map(([k, v]) => [
        <code className="doc-name">--nf-ref-{group}-{k}</code>,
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
      await navigator.clipboard.writeText(`var(${cssVar})`);
      setCopied(cssVar);
      setTimeout(() => setCopied((c) => (c === cssVar ? null : c)), 1200);
    } catch {
      /* clipboard unavailable: ignore */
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
                  aria-label={`${p.name} ${tone} ${hex}${isSeed ? '（紺桔梗）' : ''}${used ? '（使用中）' : ''}：CSS変数をコピー`}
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
    { role: 'primary', use: 'Primary ボタン・選択中の状態' },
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
                    <span className="doc-cell"><code className="doc-name">{breakable(p.name)}</code></span>
                  </td>
                  <td className="doc-color-part" data-label={labels[3]}>
                    <span className="doc-cell">
                      <span className="doc-values">
                        {p.values.map((v) => (
                          <span key={v.mode} className="doc-value">
                            {modeLabel[v.mode][0]} {v.ref} {v.hex}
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
  'display-lg': '特大の数値（SP）',
  'display-md': 'Hero（ocean）の見出し・大きな数値',
  'display-sm': 'Hero（standard）の見出し・強調する見出し・数値',
  headline: 'ページ見出し（h1）',
  'title-lg': 'セクション見出し（h2）・ダイアログのタイトル',
  'title-md': '小見出し（h3）・カード見出し',
  'body-lg': 'リード文（Hero・セクションの導入）',
  'body-md': '本文・入力値・選択肢',
  'body-sm': 'フォームの補足・エラーメッセージ・注記',
  'label-lg': 'ボタン（m）・フォームラベル・タブ・アコーディオン',
  'label-md': 'ボタン（s）',
  'label-sm': 'タグ・画像のキャプション・補足のラベル',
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

export function TypescaleTable() {
  return (
    <Table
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

const letterSpacingUse: Record<string, string> = {
  tight: '大きな数値（display）',
  normal: '本文・既定',
  wide: '和文の見出し・ロゴ',
  wider: '小さなラベル（列見出し・番号）',
  widest: '英字の小見出し（大文字）',
};
const letterSpacingSrcEntries = letterSpacingSrc['letter-spacing'] as unknown as Record<string, Src>;

/** Letter spacing: sample, token, use, value, primitive. */
export function LetterSpacingTable() {
  return (
    <Table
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

/* ---------- semantic: spacing / shape ---------- */

const spacingSrcEntries = spacingSrc.spacing as unknown as Record<string, Src> & { component: Record<string, Src> };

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
  const entries = Object.entries(tokens.spacing).filter(([, v]) => isResponsive(v)) as [string, Responsive][];
  return (
    <Table
      stack
      className="doc-spacing-table"
      only={{ 3: 'pc', 4: 'pc', 5: 'pc', 6: 'sp' }}
      head={['見本', 'トークン', '用途', '値 SP', '値 tablet', '値 pc', '値', '参照元']}
      rows={entries.map(([name, v]) => [
        <SpacingBar value={`var(--nf-spacing-${name})`} />,
        <code className="doc-name">{breakable(`--nf-spacing-${name}`)}</code>,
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
    <Table
      stack
      className="doc-spacing-table"
      head={['見本', 'トークン', '用途', '値', '参照元']}
      rows={Object.entries(tokens.spacing.component).map(([name, v]) => [
        <SpacingBar value={v} />,
        <code className="doc-name">{breakable(`--nf-spacing-component-${name}`)}</code>,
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
  'control-item': 'リストの項目の高さ（Select の選択肢）',
  'drawer-width': 'Header のドロワーの幅',
  'hero-height': '全幅 Hero（ocean）の最小の高さ',
  'hero-max-height': '`hero-height` の上限',
  'header-blur': '半透明 Header（ocean）の背景のぼかし',
  'footer-column-min': 'Footer のリンク列の最小幅（SP）',
  'effect-glow': 'Effect：ポインター周りの光の半径',
  'effect-afterglow': 'Effect：残光の半径',
  'effect-reveal': 'Effect：ポインター周りで模様が見える範囲',
  'effect-reveal-trail': 'Effect：残光の周りで模様が見える範囲',
};

const componentSizeSrc = componentSrc.component as unknown as Record<string, Src>;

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

/** Shared component dimensions (--nf-component-*): sample, token, use, value, primitive. */
export function ComponentSizeTable() {
  return (
    <Table
      stack
      className="doc-spacing-table"
      head={['見本', 'トークン', '用途', '値', '参照元']}
      rows={Object.entries(tokens.component).map(([name, v]) => {
        const value = String(v);
        const src = componentSizeSrc[name].$value as string;
        return [
          value.endsWith('px') ? <SizeBar px={parseFloat(value)} /> : <span className="doc-muted">—</span>,
          <code className="doc-name">{breakable(`--nf-component-${name}`)}</code>,
          <Use>{withCode(componentSizeUse[name])}</Use>,
          px(value),
          src.startsWith('{') ? <Ref>{refName(src)}</Ref> : <span className="doc-muted">—</span>,
        ];
      })}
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
  inner: '枠の中の小片（Tag・チェックボックス・表・棒）',
};

export function ShapeTable() {
  return (
    <Table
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
  angle: '光の傾き。0deg = 画面の正面。光は画面の上から',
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
    <Table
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

const elevationUse: Record<string, string> = {
  level0: '面に接した状態・動きの始点 / 終点',
  level1: 'セレクトのポップアップ・メニュー',
  level2: 'ダイアログ',
};
const elevationHeights = elevationSrc.elevation as unknown as Record<string, { $value: { height: number } }>;

export function ElevationTable() {
  const entries = Object.entries(tokens.elevation) as [string, string | ByMode][];
  return (
    <Table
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
    <Table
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

/* ---------- semantic: grid ---------- */

const gridDef: Record<keyof typeof tokens.grid, string> = {
  columns: '列数',
  gutter: '列の間（溝）',
  margin: '左右の余白',
  'max-width': '内容の最大幅（余白を除く）',
};

const bpText = (v: unknown) => (isResponsive(v) ? bps.map((b) => px(v[b])) : bps.map(() => px(v as string)));

export function GridTable({ theme = 'base' }: { theme?: ThemeName }) {
  const values = { ...tokens.grid, ...((themeTokens[theme] as { grid?: object }).grid ?? {}) } as Record<string, unknown>;
  return (
    <Table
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
};

export function ThemeTable() {
  return (
    <Table
      stack
      head={['Theme', '情景', '対応 Mode', '指定']}
      rows={themeNames.map((name) => [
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

/** Tokens a theme changes in one group: token, base value, theme value. */
export function ThemeTokenTable({
  theme,
  group,
}: {
  theme: ThemeName;
  group: 'color' | 'light' | 'elevation' | 'motion' | 'grid' | 'typescale' | 'spacing' | 'shape' | 'component';
}) {
  const themeModeList = themeModes[theme] as readonly Mode[];
  const mode = themeModeList[0];
  const label = themeDefinitions[theme].label;
  const rows = flatten((themeTokens[theme] as Tree)[group]).filter((r) => r.path.length);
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
      <Table
        stack
        head={['トークン', ...themeModeList.map((m) => `${label}（${modeLabel[m]}）`)]}
        rows={rows.map(({ path, value }) => {
          const full = [group, ...path];
          return [
            <code className="doc-name">{breakable(`--nf-${full.join('-')}`)}</code>,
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
    <Table
      stack
      head={['トークン', `Base（${modeLabel[mode]}）`, label]}
      rows={rows.map(({ path, value }) => {
        const full = [group, ...path];
        const baseRef = isColor ? srcRef(colorSrc, full, mode) : undefined;
        const themeRef = isColor ? srcRef(themeSrc[theme], full, mode) : undefined;
        return [
          <code className="doc-name">{breakable(`--nf-${full.join('-')}`)}</code>,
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
    <Table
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
    <code className="doc-wrap">{paramType(p)}</code>,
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
  return <Table head={['Prop', 'Type', 'Default', '範囲', 'Description']} rows={rows} stack />;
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
  return <Table head={['プリセット', 'id', '値']} rows={rows} stack />;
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
  return <Table head={['Theme・Mode', 'Effect なし', '本文の列（15%）', 'Effect の見え方（基準の対象外）']} rows={rows} stack />;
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
  // scroll to #id once this heading exists (the page loads after the route), and again when the hash changes
  // to it later (a redirect of an old #anchor lands on a page that is already shown)
  const { hash } = useLocation();
  useLayoutEffect(() => {
    let target = hash.slice(1);
    try {
      target = decodeURIComponent(target);
    } catch {}
    if (!id || target !== id) return;
    // now (the heading exists), and once more after the rest of the page has laid out
    const scroll = () => document.getElementById(id)?.scrollIntoView();
    scroll();
    const timer = setTimeout(scroll, 100);
    return () => clearTimeout(timer);
  }, [id, hash]);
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

export const mdxComponents: MDXComponents = {
  h2: (props) => <DocHeading as="h2" {...props} />,
  h3: (props) => <DocHeading as="h3" {...props} />,
  table: MdxTable,
  pre: (props) => <ScrollPre {...props} />,
  td: ({ children, ...props }) => (
    <td {...props}>
      <span className="doc-cell">{children}</span>
    </td>
  ),
};

import { useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode, type RefObject } from 'react';
import type { MDXComponents } from 'mdx/types';
import { breakpoints, colorPalettes, colorTones, ref, themes, tokens, type Theme } from '@nf/tokens';
// Token sources: used only to show which primitive each semantic token refers to.
import colorSrc from '../../../tokens/semantic/color.json';
import typescaleSrc from '../../../tokens/semantic/typescale.json';
import spacingSrc from '../../../tokens/semantic/spacing.json';
import shapeSrc from '../../../tokens/semantic/shape.json';

/* ---------- building blocks used inside .mdx pages ---------- */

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
export function PageHeader({ title, lead, status }: { title: string; lead?: ReactNode; status?: Status }) {
  return (
    <header className="doc-header">
      <h1>
        {title} {status && <StatusBadge status={status} />}
      </h1>
      {lead && <p className="doc-lead">{lead}</p>}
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
export function Preview({ children, code, column, gap }: { children: ReactNode; code?: string; column?: boolean; gap?: string }) {
  return (
    <figure className="doc-preview">
      <div className="doc-preview__stage" data-column={column || undefined} style={gap ? { gap } : undefined}>{children}</div>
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

const modes = Object.keys(breakpoints) as (keyof typeof breakpoints)[];
type Moded = Record<(typeof modes)[number], string | number>;
const isModed = (v: unknown): v is Moded => !!v && typeof v === 'object' && 'sp' in v;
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

type PrimitiveGroup = 'font-size' | 'spacing' | 'radius' | 'line-height' | 'font-weight' | 'font-family';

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

type Themed = Record<Theme, string>;
type ColorSrcEntry = Src | { fill: Src; 'on-fill': Src };
const colorSrcEntries = colorSrc.color as unknown as Record<string, ColorSrcEntry>;

/** Primitive tones referenced by semantic colors ("300-15"). */
const usedTones = new Set(
  Object.values(colorSrcEntries).flatMap((e) =>
    ('fill' in e ? [e.fill, e['on-fill']] : [e]).flatMap((s) => themes.map((t) => srcValue(s, t))),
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

type ColorEntry = Themed | { fill: Themed; 'on-fill': Themed };
const colorValues = tokens.color as unknown as Record<string, ColorEntry>;
const themeLabel: Record<Theme, string> = { light: 'Light', dark: 'Dark' };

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
    { role: 'scrim', use: 'ダイアログ背後の幕（不透明度：`--nf-opacity-scrim`）' },
  ],
  text: [
    { role: 'surface', part: 'on-fill', use: '本文・見出し・アイコン', textOn: 'surface' },
    { role: 'on-surface-variant', use: '補足文・placeholder・補助アイコン', textOn: 'surface' },
    { role: 'inverse-primary', use: 'inverse-surface 上の強調・リンク', textOn: 'inverse-surface' },
  ],
  border: [
    { role: 'outline', use: '入力欄・チェックボックス・Secondary ボタンの枠' },
    { role: 'outline-variant', use: '区切り線・カード・ポップアップの枠、無効状態の枠' },
  ],
  action: [
    { role: 'primary', use: 'Primary ボタン・選択中の状態・フォーカスリング' },
    { role: 'primary-container', use: '弱い強調の面（お知らせ・バッジ）' },
    { role: 'secondary', use: 'primary に次ぐ強調' },
    { role: 'secondary-container', use: '弱い補助の強調（タグ向け）' },
    { role: 'tertiary', use: 'primary と対比させるアクセント' },
    { role: 'tertiary-container', use: '弱いアクセント（ハイライト向け）' },
  ],
  status: [
    { role: 'error', use: 'エラーの文字・枠・必須マーク' },
    { role: 'error-container', use: 'エラーメッセージの面' },
    { role: 'success', use: '成功の文字・アイコン' },
    { role: 'success-container', use: '成功メッセージの面' },
    { role: 'warning', use: '警告の文字・アイコン' },
    { role: 'warning-container', use: '警告メッセージの面' },
  ],
  link: [
    { role: 'primary', part: 'fill', use: 'リンク（未訪問）', textOn: 'surface' },
    { role: 'link-visited', use: '訪問済みリンク', textOn: 'surface' },
  ],
};
export type ColorGroup = keyof typeof colorGroups;

const fillOf = (role: string, theme: Theme) => {
  const e = colorValues[role];
  return 'fill' in e ? e.fill[theme] : e[theme];
};

/** Rows of one color row: [css var, theme values, primitive refs]. */
function colorParts(row: ColorRow) {
  const value = colorValues[row.role];
  const src = colorSrcEntries[row.role];
  const parts: ('fill' | 'on-fill' | null)[] = 'fill' in value ? (row.part ? [row.part] : ['fill', 'on-fill']) : [null];
  return parts.map((part) => {
    const v = (part && 'fill' in value ? value[part] : value) as Themed;
    const s = (part && 'fill' in src ? src[part] : src) as Src;
    return {
      name: `--nf-color-${row.role}${part ? `-${part}` : ''}`,
      values: themes.map((t) => ({ theme: t, hex: v[t], ref: srcValue(s, t) })),
    };
  });
}

function ColorSample({ row, theme }: { row: ColorRow; theme: Theme }) {
  const value = colorValues[row.role];
  if (row.textOn) {
    const color = row.part === 'on-fill' && 'fill' in value ? value['on-fill'][theme] : fillOf(row.role, theme);
    return (
      <span className="doc-color-sample" style={{ background: fillOf(row.textOn, theme), color }} title={themeLabel[theme]}>
        Aa
      </span>
    );
  }
  if ('fill' in value) {
    return (
      <span className="doc-color-sample" style={{ background: value.fill[theme], color: value['on-fill'][theme] }} title={themeLabel[theme]}>
        Aa
      </span>
    );
  }
  return <span className="doc-color-sample" style={{ background: value[theme] }} title={themeLabel[theme]} />;
}

/** Semantic colors of one group: sample (light / dark), use, token, value (primitive + hex). */
export function ColorTokenTable({ group }: { group: ColorGroup }) {
  return (
    <Table
      className="doc-color-table"
      stack
      head={['見本（L / D）', '用途', 'トークン', '値（L ライト / D ダーク）']}
      labels={['見本（L / D）', '用途', 'トークン', '値（L / D）']}
      rows={colorGroups[group].map((row) => {
        const parts = colorParts(row);
        const base = `--nf-color-${row.role}`;
        const suffixes = parts.map((p) => p.name.slice(base.length)).filter(Boolean);
        return [
          <span className="doc-color-samples" aria-hidden="true">
            {themes.map((t) => <ColorSample key={t} row={row} theme={t} />)}
          </span>,
          <span className="doc-color-use">{withCode(row.use)}</span>,
          <span className="doc-token" data-pair={suffixes.length > 0 || undefined}>
            {parts.map((p) => <code key={p.name} className="doc-name">{breakable(p.name)}</code>)}
          </span>,
          <span className="doc-values">
            {parts.map((p) => (
              <span key={p.name} className="doc-values__part">
                {suffixes.length > 0 && <span className="doc-values__label">{p.name.slice(base.length)}</span>}
                {p.values.map((v) => (
                  <span key={v.theme} className="doc-value">
                    {themeLabel[v.theme][0]} {v.ref} {v.hex}
                  </span>
                ))}
              </span>
            ))}
          </span>,
        ];
      })}
    />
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
  'display-lg': 'ヒーローの見出し（大）',
  'display-md': 'ヒーローの見出し（中）',
  'display-sm': 'ヒーローの見出し（小）',
  headline: 'ページ見出し（h1）',
  'title-lg': 'セクション見出し（h2）・ダイアログのタイトル',
  'title-md': '小見出し（h3）・カード見出し',
  'body-lg': '長文の本文向け',
  'body-md': '本文・入力値・選択肢',
  'body-sm': 'フォームの補足・エラーメッセージ・注記',
  'label-lg': 'ボタン（m）・フォームラベル・タブ・アコーディオン',
  'label-md': 'ボタン（s）',
  'label-sm': 'バッジ・キャプション向け',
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
        const sizes = isModed(s) ? modes.map((m) => px(s[m])) : modes.map(() => px(s as string));
        const src = typeSrc[r];
        const sizeRefs = [...new Set(modes.map((m) => srcValue(src.size, m)))];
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
  const entries = Object.entries(tokens.spacing).filter(([, v]) => isModed(v)) as [string, Moded][];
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
        ...modes.map((m) => px(v[m])),
        spSizes(modes.map((m) => px(v[m]))),
        <Ref>{joinRefs([...new Set(modes.map((m) => srcValue(spacingSrcEntries[name], m)))])}</Ref>,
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

const shapeSrcEntries = shapeSrc.shape as unknown as Record<string, Src>;
const shapeUse: Record<string, string> = {
  'corner-none': '角を丸めない面（全幅の帯・表）',
  'corner-xs': 'チェックボックス・リンクのフォーカス枠',
  'corner-s': '入力欄・セレクトのポップアップ',
  'corner-m': 'カード・パネル向け',
  'corner-l': 'ダイアログ',
  'corner-full': 'ボタン・ラジオ・アイコンボタン',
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

const elevationUse: Record<string, string> = {
  level1: 'セレクトのポップアップ・メニュー',
  level2: 'ダイアログ',
};

export function ElevationTable() {
  const entries = Object.entries(tokens.elevation) as [string, Themed][];
  return (
    <Table
      stack
      head={['見本', 'トークン', '用途', ...themes.map((t) => `値 ${themeLabel[t]}`)]}
      rows={entries.map(([name, v]) => [
        <span className="doc-elevation-stage" aria-hidden="true">
          <span className="doc-elevation" style={{ boxShadow: `var(--nf-elevation-${name})` }} />
        </span>,
        <code className="doc-name">--nf-elevation-{name}</code>,
        <Use>{elevationUse[name]}</Use>,
        ...themes.map((t) => <code className="doc-wrap">{v[t]}</code>),
      ])}
    />
  );
}

export function BreakpointTable() {
  const entries = Object.entries(breakpoints);
  return (
    <Table
      stack
      head={['モード', '範囲']}
      rows={entries.map(([mode, min], i) => {
        const next = entries[i + 1]?.[1];
        return [<code>{mode}</code>, next ? `${min} 〜 ${parseInt(next) - 1}px` : `${min} 〜`];
      })}
    />
  );
}

/* ---------- styling for plain markdown inside .mdx ---------- */

/** Markdown table: labels each cell with its column head for the SP stacked layout. */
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

export const mdxComponents: MDXComponents = {
  table: MdxTable,
  pre: (props) => <ScrollPre {...props} />,
  td: ({ children, ...props }) => (
    <td {...props}>
      <span className="doc-cell">{children}</span>
    </td>
  ),
};

import { useState, type ReactNode } from 'react';
import type { MDXComponents } from 'mdx/types';
import { breakpoints, colorPalettes, colorTones, ref, themes, tokens, vars, type Theme } from '@nf/tokens';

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
export function Preview({ children, code, column }: { children: ReactNode; code?: string; column?: boolean }) {
  return (
    <figure className="doc-preview">
      <div className="doc-preview__stage" data-column={column || undefined}>{children}</div>
      {code && (
        <pre className="doc-preview__code">
          <code>{code.trim()}</code>
        </pre>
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

function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className="doc-table-wrap">
      <table className="doc-table">
        <thead>
          <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const modes = Object.keys(breakpoints) as (keyof typeof breakpoints)[];
type Moded = Record<(typeof modes)[number], string | number>;
const isModed = (v: unknown): v is Moded => !!v && typeof v === 'object' && 'sp' in v;

/* ---------- primitives ---------- */

type PrimitiveGroup = 'font-size' | 'spacing' | 'radius' | 'line-height' | 'font-weight' | 'font-family';

/** Table of one primitive group (--nf-ref-*). */
export function PrimitiveTable({ group }: { group: PrimitiveGroup }) {
  const entries = Object.entries(ref[group]) as [string, unknown][];
  return (
    <Table
      head={['Token', 'Value']}
      rows={entries.map(([k, v]) => [
        <code>--nf-ref-{group}-{k}</code>,
        Array.isArray(v) ? v.join(', ') : String(v),
      ])}
    />
  );
}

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
    <div className="doc-palette-wrap">
      <div className="doc-palette" style={{ gridTemplateColumns: `40px repeat(${colorPalettes.length}, minmax(64px, 1fr))` }}>
        <span />
        {colorPalettes.map((p) => (
          <span key={p.name} className="doc-palette__head">
            {p.name}
            {p.hue !== null && p.hue !== Number(p.name) && <small>h {p.hue}</small>}
          </span>
        ))}
        {colorTones.map((tone) => (
          <div key={tone} className="doc-palette__row">
            <span className="doc-palette__tone">{tone}</span>
            {colorPalettes.map((p) => {
              const hex = palette[p.name][tone];
              const cssVar = `--nf-ref-color-${p.name}-${tone}`;
              const isSeed = p.name === '300' && tone === 15;
              return (
                <button
                  key={p.name}
                  type="button"
                  className="doc-swatch"
                  data-dark={tone <= 45}
                  data-seed={isSeed || undefined}
                  style={{ background: hex }}
                  onClick={() => copy(cssVar)}
                  aria-label={`${p.name} ${tone} ${hex}${isSeed ? '（紺桔梗）' : ''}：CSS変数をコピー`}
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
    </div>
  );
}

/* ---------- semantic: color ---------- */

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

type Themed = Record<Theme, string>;
type ColorEntry = Themed | { fill: Themed; 'on-fill': Themed };
const colorEntries = Object.entries(tokens.color) as [string, ColorEntry][];
const pairRoles = colorEntries.filter((e): e is [string, { fill: Themed; 'on-fill': Themed }] => 'fill' in e[1]);
const singleRoles = colorEntries.filter((e): e is [string, Themed] => !('fill' in e[1]));
const themeLabel: Record<Theme, string> = { light: 'Light', dark: 'Dark' };

/** Fill / on-fill pairs with WCAG contrast ratio, per theme. */
export function SemanticColorPairs() {
  return (
    <>
      {themes.map((theme) => (
        <section key={theme} className="doc-theme-block" data-theme={theme} aria-label={themeLabel[theme]}>
          <p className="doc-theme-block__label">{themeLabel[theme]}</p>
          <div className="doc-color-pairs">
            {pairRoles.map(([role, v]) => {
              const fill = v.fill[theme];
              const on = v['on-fill'][theme];
              return (
                <div key={role} className="doc-color-pair" style={{ background: fill, color: on }}>
                  <strong>{role}</strong>
                  <span>Aa あ</span>
                  <code>fill {fill}</code>
                  <code>on-fill {on}</code>
                  <code>{contrast(fill, on).toFixed(1)} : 1</code>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}

/** Standalone semantic colors (no pair), per theme. */
export function SemanticColorSingles() {
  return (
    <Table
      head={['Token', ...themes.map((t) => themeLabel[t])]}
      rows={singleRoles.map(([k, v]) => [
        <code>--nf-color-{k}</code>,
        ...themes.map((t) => (
          <span className="doc-chip-value">
            <span className="doc-chip" style={{ background: v[t] }} aria-hidden="true" />
            {v[t]}
          </span>
        )),
      ])}
    />
  );
}

/* ---------- semantic: typography ---------- */

export function FontFamilyTable() {
  return (
    <Table
      head={['Token', 'Value', 'Sample']}
      rows={[
        ['--nf-ref-font-family-latin', ref['font-family'].latin.join(', '), vars['font-family'].base],
        ['--nf-ref-font-family-ja', ref['font-family'].ja.join(', '), vars['font-family'].base],
        ['--nf-font-family-base', tokens['font-family'].base.join(', '), vars['font-family'].base],
      ].map(([name, value, family]) => [
        <code>{name}</code>,
        <code>{value}</code>,
        <span style={{ fontFamily: name.includes('latin') ? 'var(--nf-ref-font-family-latin)' : name.includes('-ja') ? 'var(--nf-ref-font-family-ja)' : family, fontSize: vars.typescale['title-lg'].size }}>
          Nature Fusion 自然
        </span>,
      ])}
    />
  );
}

type Role = keyof typeof tokens.typescale;
const roles = Object.keys(tokens.typescale) as Role[];
const px = (v: string | number) => String(v).replace('px', '');

/** Type roles at the current breakpoint. */
export function TypescaleSamples() {
  return (
    <div className="doc-type-scale">
      {roles.map((r) => (
        <div key={r} className="doc-type-scale__row">
          <code>{r}</code>
          <span className={`nf-typescale-${r} doc-type-scale__sample`}>Nature Fusion 自然</span>
        </div>
      ))}
    </div>
  );
}

export function TypescaleTable() {
  return (
    <Table
      head={['Role', 'Size SP', 'tablet', 'pc', 'Line height', 'Weight']}
      rows={roles.map((r) => {
        const t = tokens.typescale[r];
        const s = t.size as unknown;
        const sizes = isModed(s) ? modes.map((m) => px(s[m])) : modes.map(() => px(s as string));
        return [<code>{r}</code>, ...sizes, String(t['line-height']), String(t.weight)];
      })}
    />
  );
}

/* ---------- semantic: spacing / shape ---------- */

export function SpacingTable() {
  const entries = Object.entries(tokens.spacing).filter(([, v]) => isModed(v)) as [string, Moded][];
  return (
    <Table
      head={['Token', 'SP', 'tablet', 'pc', '現在値']}
      rows={entries.map(([name, v]) => [
        <code>--nf-spacing-{name}</code>,
        ...modes.map((m) => px(v[m])),
        <span className="doc-spacing-bar" style={{ width: `var(--nf-spacing-${name})` }} aria-hidden="true" />,
      ])}
    />
  );
}

export function ComponentSpacingTable() {
  return (
    <Table
      head={['Token', 'px', '']}
      rows={Object.entries(tokens.spacing.component).map(([name, v]) => [
        <code>--nf-spacing-component-{name}</code>,
        px(v),
        <span className="doc-spacing-bar" style={{ width: v }} aria-hidden="true" />,
      ])}
    />
  );
}

export function ShapeTable() {
  return (
    <Table
      head={['Token', 'px', '見本']}
      rows={Object.entries(tokens.shape).map(([name, v]) => [
        <code>--nf-shape-{name}</code>,
        px(v),
        <span className="doc-shape" style={{ borderRadius: v }} aria-hidden="true" />,
      ])}
    />
  );
}

export function ElevationTable() {
  const entries = Object.entries(tokens.elevation) as [string, Themed][];
  return (
    <Table
      head={['Token', ...themes.map((t) => themeLabel[t]), '見本']}
      rows={entries.map(([name, v]) => [
        <code>--nf-elevation-{name}</code>,
        ...themes.map((t) => <code className="doc-wrap">{v[t]}</code>),
        <span className="doc-elevation" style={{ boxShadow: `var(--nf-elevation-${name})` }} aria-hidden="true" />,
      ])}
    />
  );
}

export function BreakpointTable() {
  const entries = Object.entries(breakpoints);
  return (
    <Table
      head={['Mode', '範囲']}
      rows={entries.map(([mode, min], i) => {
        const next = entries[i + 1]?.[1];
        return [<code>{mode}</code>, next ? `${min} 〜 ${parseInt(next) - 1}px` : `${min} 〜`];
      })}
    />
  );
}

/* ---------- styling for plain markdown inside .mdx ---------- */

export const mdxComponents: MDXComponents = {
  table: (props) => (
    <div className="doc-table-wrap">
      <table className="doc-table" {...props} />
    </div>
  ),
};

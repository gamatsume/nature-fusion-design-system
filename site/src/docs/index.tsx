import { useState, type ReactNode } from 'react';
import type { MDXComponents } from 'mdx/types';
import { breakpoints, color, colorPalettes, colorTones, fontFamily, fontSize, spacing, vars } from '@nf/tokens';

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
export function Preview({ children, code }: { children: ReactNode; code?: string }) {
  return (
    <figure className="doc-preview">
      <div className="doc-preview__stage">{children}</div>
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

/* ---------- token visualizations (read directly from tokens) ---------- */

export function FontFamilyTable() {
  const entries = Object.entries(fontFamily) as [keyof typeof fontFamily, string][];
  return (
    <div className="doc-table-wrap">
      <table className="doc-table">
        <thead>
          <tr><th>Token</th><th>Value</th><th>Sample</th></tr>
        </thead>
        <tbody>
          {entries.map(([name, stack]) => (
            <tr key={name}>
              <td><code>--nf-font-family-{name}</code></td>
              <td><code>{stack}</code></td>
              <td style={{ fontFamily: vars.fontFamily[name], fontSize: vars.fontSize.l }}>Nature Fusion 自然と融合</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FontSizeScale() {
  const entries = Object.entries(fontSize).reverse() as [keyof typeof fontSize, string][];
  return (
    <div className="doc-type-scale">
      {entries.map(([name, px]) => (
        <div key={name} className="doc-type-scale__row">
          <code>{name}</code>
          <span className="doc-muted">{px}</span>
          <span className="doc-type-scale__sample" style={{ fontSize: vars.fontSize[name] }}>
            Nature Fusion 自然
          </span>
        </div>
      ))}
    </div>
  );
}

export function FontSizeTable() {
  return (
    <div className="doc-table-wrap">
      <table className="doc-table">
        <thead>
          <tr><th>Token</th><th>px</th><th>CSS variable</th></tr>
        </thead>
        <tbody>
          {Object.entries(fontSize).reverse().map(([name, px]) => (
            <tr key={name}>
              <td><code>{name}</code></td>
              <td>{px}</td>
              <td><code>--nf-font-size-{name}</code></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SpacingTable() {
  const entries = Object.entries(spacing) as [keyof typeof spacing, (typeof spacing)[keyof typeof spacing]][];
  return (
    <div className="doc-table-wrap">
      <table className="doc-table">
        <thead>
          <tr>
            <th>Token</th><th>SP</th><th>tablet</th><th>pc</th>
            <th>現在値</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([name, v]) => (
            <tr key={name}>
              <td><code>{name}</code></td>
              <td>{v.sp}</td><td>{v.tablet}</td><td>{v.pc}</td>
              <td>
                <span className="doc-spacing-bar" style={{ width: vars.spacing[name] }} aria-hidden="true" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BreakpointTable() {
  const entries = Object.entries(breakpoints);
  return (
    <div className="doc-table-wrap">
      <table className="doc-table">
        <thead>
          <tr><th>Mode</th><th>範囲</th></tr>
        </thead>
        <tbody>
          {entries.map(([mode, min], i) => {
            const next = entries[i + 1]?.[1];
            const range = next ? `${min} 〜 ${parseInt(next) - 1}px` : `${min} 〜`;
            return (
              <tr key={mode}>
                <td><code>{mode}</code></td>
                <td>{range}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Primitive palette grid. Click a swatch to copy its CSS variable. */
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
              const hex = color[p.name][tone];
              const cssVar = `--nf-color-${p.name}-${tone}`;
              const isSeed = p.name === '300' && tone === 15;
              return (
                <button
                  key={p.name}
                  type="button"
                  className="doc-swatch"
                  data-dark={tone <= 55}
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

/* ---------- styling for plain markdown inside .mdx ---------- */

export const mdxComponents: MDXComponents = {
  table: (props) => (
    <div className="doc-table-wrap">
      <table className="doc-table" {...props} />
    </div>
  ),
};

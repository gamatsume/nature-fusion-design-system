import { Fragment, useMemo, useState } from 'react';

/** Break opportunities after each "-" (long token names). */
const breakable = (name: string) =>
  name.split(/(?<=-)/).map((part, i) => (
    <Fragment key={i}>
      {part}
      <wbr />
    </Fragment>
  ));
import type { ComponentInfo, PanelDef } from '../registry';
import { label, partsOf, tokensOf } from '../scan';

function Tokens({ info }: { info: ComponentInfo }) {
  const parts = useMemo(() => partsOf(info), [info]);
  const [index, setIndex] = useState(0);
  const el = parts[index] ?? info.element;
  const uses = useMemo(() => tokensOf(el).sort((a, b) => a.property.localeCompare(b.property)), [el]);
  return (
    <div className="nf-devtools-stack">
      <label className="nf-devtools-field">
        <span>要素</span>
        <select value={index} onChange={(e) => setIndex(Number(e.target.value))}>
          {parts.map((p, i) => (
            <option key={i} value={i}>
              {label(p)}
            </option>
          ))}
        </select>
      </label>
      {uses.length ? (
        <div className="nf-devtools-scroll" tabIndex={0} role="region" aria-label="トークン一覧">
          <table className="nf-devtools-table nf-devtools-table--tokens">
            <thead>
              <tr>
                <th scope="col">プロパティ</th>
                <th scope="col">トークン</th>
                <th scope="col">算出値</th>
              </tr>
            </thead>
            <tbody>
              {uses.map((u, i) => (
                <tr key={i}>
                  <td className="nf-devtools-table__key">
                    <code>{u.property}</code>
                    <div className="nf-devtools-muted">
                      <code>{u.selector}</code>
                    </div>
                  </td>
                  <td data-label="トークン">
                    <ul className="nf-devtools-list">
                      {u.tokens.map((t) => (
                        <li key={t.name}>
                          <code className="nf-devtools-token">{breakable(t.name)}</code>
                          <div className="nf-devtools-muted">
                            {/^#|^rgb|^oklch|^color/.test(t.value) && <span className="nf-devtools-swatch" style={{ background: t.value }} />}
                            <code>{t.value}</code>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td data-label="算出値">
                    <code>{u.computed}</code>
                    {u.full && (
                      <details className="nf-devtools-details">
                        <summary>全体</summary>
                        <code>{u.full}</code>
                      </details>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>--nf-* の使用なし</p>
      )}
    </div>
  );
}

export default { id: 'tokens', title: 'トークン', order: 20, render: (info) => <Tokens info={info} /> } satisfies PanelDef;

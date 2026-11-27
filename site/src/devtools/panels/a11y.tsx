import type { PanelDef } from '../registry';
import { a11yNodesOf, ariaAttrs, label, nameOf, roleOf } from '../scan';

export default {
  id: 'a11y',
  title: 'a11y',
  order: 40,
  render: (info) => (
    <div className="nf-devtools-scroll" tabIndex={0} role="region" aria-label="アクセシビリティ情報">
      <table className="nf-devtools-table">
        <thead>
          <tr>
            <th scope="col">要素</th>
            <th scope="col">role</th>
            <th scope="col">アクセシブルネーム</th>
            <th scope="col">aria-*</th>
          </tr>
        </thead>
        <tbody>
          {a11yNodesOf(info.element).map((el, i) => {
            const { role, implicit } = roleOf(el);
            const { name, from } = nameOf(el);
            const aria = ariaAttrs(el);
            const tabindex = el.getAttribute('tabindex');
            return (
              <tr key={i}>
                <td>
                  <code>
                    {el.tagName.toLowerCase()}
                    {label(el).startsWith('.') ? label(el) : ''}
                  </code>
                </td>
                <td>
                  {role ? <code>{role}</code> : '—'}
                  {role && implicit && <div className="nf-devtools-muted">暗黙</div>}
                </td>
                <td>
                  {name || '—'}
                  {from && <div className="nf-devtools-muted">{from}</div>}
                </td>
                <td>
                  {aria.length || tabindex !== null ? (
                    <ul className="nf-devtools-list">
                      {tabindex !== null && (
                        <li>
                          <code>tabindex="{tabindex}"</code>
                        </li>
                      )}
                      {aria.map(([k, v]) => (
                        <li key={k}>
                          <code>
                            {k}="{v}"
                          </code>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  ),
} satisfies PanelDef;

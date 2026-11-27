import type { PanelDef } from '../registry';
import { dataAttrs, label, locationOf, parentComponentOf, partsOf } from '../scan';

export default {
  id: 'overview',
  title: '概要',
  order: 10,
  render: (info) => {
    const states = partsOf(info)
      .map((el) => ({ el, attrs: dataAttrs(el) }))
      .filter((p) => p.attrs.length);
    const location = locationOf(info.element);
    const parent = parentComponentOf(info.element);
    return (
      <dl className="nf-devtools-dl">
        <dt>コンポーネント</dt>
        <dd>{info.def.name}</dd>
        <dt>番号</dt>
        <dd>
          #{info.number}（{info.def.name} {info.indexInKind} / {info.countInKind}）
        </dd>
        <dt>要素</dt>
        <dd>
          <code>
            {info.element.tagName.toLowerCase()}
            {label(info.element)}
          </code>
        </dd>
        <dt>属性・状態</dt>
        <dd>
          {states.length ? (
            <ul className="nf-devtools-list">
              {states.map(({ el, attrs }, i) => (
                <li key={i}>
                  <code>{label(el)}</code>
                  <ul className="nf-devtools-chips">
                    {attrs.map(([k, v]) => (
                      <li key={k} title={v ? `${k}="${v}"` : k}>
                        <code>{v ? `${k}="${v}"` : k}</code>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ) : (
            'なし'
          )}
        </dd>
        <dt>親コンポーネント</dt>
        <dd>{parent?.name ?? 'なし'}</dd>
        <dt>位置</dt>
        <dd>
          {location.length ? (
            <ol className="nf-devtools-crumbs">
              {location.map((l, i) => (
                <li key={i}>
                  <code>{l.label}</code>
                  {l.heading && <span>「{l.heading}」</span>}
                </li>
              ))}
            </ol>
          ) : (
            'なし'
          )}
        </dd>
      </dl>
    );
  },
} satisfies PanelDef;

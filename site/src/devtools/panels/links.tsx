import { STORYBOOK_URL } from '../components';
import type { PanelDef } from '../registry';

export default {
  id: 'links',
  title: 'リンク',
  order: 30,
  render: ({ def }) => (
    <dl className="nf-devtools-dl">
      <dt>ドキュメント</dt>
      <dd>
        {def.doc ? (
          <a href={`${import.meta.env.BASE_URL}${def.doc}`} target="_blank" rel="noreferrer">
            /{def.doc}
          </a>
        ) : (
          'なし'
        )}
      </dd>
      <dt>Storybook</dt>
      <dd>
        {def.story ? (
          <a href={`${STORYBOOK_URL}/?path=/story/${def.story}`} target="_blank" rel="noreferrer">
            {def.story}
          </a>
        ) : (
          'なし'
        )}
      </dd>
      <dt>ソース</dt>
      <dd>
        <code>{def.source}</code>
      </dd>
    </dl>
  ),
} satisfies PanelDef;

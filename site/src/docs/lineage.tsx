import { createContext, useContext } from 'react';
import type { PageMeta } from '../nav';

/** Frontmatter of the .mdx page being shown (main.tsx / check-pages.mjs provide it). */
export const PageMetaContext = createContext<Partial<PageMeta> | undefined>(undefined);

/** Component / Effect pages: 別名 and 改訂 (frontmatter aliases / revision / updated), next to the title. */
export function PageFacts() {
  const meta = useContext(PageMetaContext);
  if (!meta?.aliases?.length && meta?.revision === undefined) return null;
  return (
    <dl className="doc-facts">
      {meta.aliases?.length ? (
        <div>
          <dt>別名</dt>
          <dd>{meta.aliases.join('・')}</dd>
        </div>
      ) : null}
      {meta.revision !== undefined && (
        <div>
          <dt>改訂</dt>
          <dd>
            {meta.revision}
            {meta.updated && (
              <>
                {'（'}
                <time dateTime={meta.updated}>{meta.updated}</time>
                {'）'}
              </>
            )}
          </dd>
        </div>
      )}
    </dl>
  );
}

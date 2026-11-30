import { createContext, useContext, type ReactNode } from 'react';
import { Link as RouterLink } from 'react-router';
import { pageLabel, principleLinks, type PageMeta } from '../nav';

/** Frontmatter of the .mdx page being shown (main.tsx / check-pages.mjs provide it). */
export const PageMetaContext = createContext<Partial<PageMeta> | undefined>(undefined);

const join = (items: ReactNode[]): ReactNode[] => items.flatMap((el, i) => (i ? ['・', el] : [el]));

/** 受け継ぐ原則 / 上の層 under the page title. */
export function Lineage({ meta }: { meta?: Partial<PageMeta> }) {
  const fromContext = useContext(PageMetaContext);
  const { principles = [], from = [] } = meta ?? fromContext ?? {};
  if (!principles.length && !from.length) return null;
  return (
    <dl className="doc-lineage">
      {principles.length > 0 && (
        <div>
          <dt>受け継ぐ原則</dt>
          <dd>
            {join(
              principles.map((n) => (
                <RouterLink key={n} to={principleLinks[n]}>
                  原則 {n}
                </RouterLink>
              )),
            )}
          </dd>
        </div>
      )}
      {from.length > 0 && (
        <div>
          <dt>上の層</dt>
          <dd>
            {join(
              from.map((path) => (
                <RouterLink key={path} to={path}>
                  {pageLabel(path) ?? path}
                </RouterLink>
              )),
            )}
          </dd>
        </div>
      )}
    </dl>
  );
}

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

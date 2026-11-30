import { useLayoutEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import { themeDefinitions } from '@nf/themes';
import { PageHeader } from '../docs';
import { demos } from './list';
import './demos.css';

const FRAME_W = 1280;
const FRAME_H = 800;

/** Live, scaled-down first view of a demo (its own document, so its own theme). Decorative. */
function DemoThumb({ slug }: { slug: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.style.setProperty('--demo-thumb-scale', String(el.clientWidth / FRAME_W)));
    ro.observe(el);
    // never leave the skeleton (and a hidden iframe) up if the load event was missed
    const fallback = setTimeout(() => setLoaded(true), 6000);
    return () => {
      ro.disconnect();
      clearTimeout(fallback);
    };
  }, []);
  return (
    <div ref={box} className="demo-index__thumb" data-loaded={loaded || undefined} inert>
      {/* skeleton until the page has painted */}
      <span className="demo-index__skeleton" />
      <iframe
        src={`${import.meta.env.BASE_URL}demos/${slug}?thumb`}
        onLoad={() => setTimeout(() => setLoaded(true), 600)}
        width={FRAME_W}
        height={FRAME_H}
        loading="lazy"
        tabIndex={-1}
        title=""
      />
    </div>
  );
}

/** Demo list: a live thumbnail per demo. */
export function DemosIndex() {
  return (
    <>
      <PageHeader title="Demos" lead="Theme ごとのサイト・ダッシュボードのサンプル。" />
      <ul className="demo-index">
        {demos.map((d) => (
          <li key={d.slug}>
            <RouterLink to={`/demos/${d.slug}`} className="demo-index__card">
              <DemoThumb slug={d.slug} />
              <span className="demo-index__body">
                <span className="demo-index__name">
                  {d.name}
                  <span className="demo-index__ja">{d.nameJa}</span>
                </span>
                <span className="demo-index__meta">Theme：{themeDefinitions[d.theme].label}｜{d.site}</span>
              </span>
            </RouterLink>
          </li>
        ))}
      </ul>
    </>
  );
}

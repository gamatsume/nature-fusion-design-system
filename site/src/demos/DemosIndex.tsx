import { useContext, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { Link as RouterLink, UNSAFE_ViewTransitionContext as ViewTransitionContext, useNavigate } from 'react-router';
import { themeDefinitions } from '@nf/themes';
import { motionAllowed } from '@nf/motion';
import { PageHeader } from '../docs';
import { demos, type DemoEntry } from './list';
import { demoStartMode } from './DemoLoading';
import { principleLinks, routeMeta } from '../nav';
import './demosIndex.css';

const FRAME_W = 1280;
const FRAME_H = 800;

/*
 * Card → demo (and back): one view transition. The thumbnail (a scaled first view of the demo) grows into the
 * demo's first screen, and shrinks back into its card on the way back (demosIndex.css). <html data-demo-vt> is set
 * for the run (open = into the demo, close = back): the card's thumbnail and, on the demo page, <html> itself share the name demo-stage.
 * No View Transitions API, prefers-reduced-motion or motion paused: the page switches at once.
 */
const VT_ATTR = 'data-demo-vt';
const INDEX_PATH = '/demos';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const pathOf = (url: string) => {
  const p = new URL(url, window.location.href).pathname;
  return (base && p.startsWith(base) ? p.slice(base.length) : p).replace(/\/$/, '') || '/';
};
/** The card's loading ground: in the demo's theme × mode. */
const waitOf = (slug: string) => document.querySelector(`.demo-index__wait[data-slug="${slug}"]`);
/**
 * The list's scroll when it was left for a demo: back on the list, the page returns there (the docs layout scrolls
 * a new page to the top), so the card the stage shrinks into is on screen. Restored in a microtask after the
 * effects of the commit (the layout's scroll to the top runs after the list's own effect), before the view
 * transition's new picture is taken.
 */
let listScrollY: number | null = null;
/**
 * The browser's own scroll restoration is off only for the list's history entry when a card opened a demo (it moved
 * the restored list after the transition back). Inside the demo (its own pages, back and forward) and on docs pages
 * it stays the browser's.
 */
const setRestoration = (v: ScrollRestoration) => {
  if ('scrollRestoration' in history) history.scrollRestoration = v;
};
const rememberListScroll = (viaCard = false) => {
  if (!document.querySelector('.demo-index')) return;
  listScrollY = window.scrollY;
  if (!viaCard) return;
  // the mode belongs to the history entry: 'manual' while the list's entry is current, then 'auto' on the demo's
  // entry (the open transition's end, markTransition; without one, once the URL has changed)
  setRestoration('manual');
  if (canMorph()) return;
  const start = performance.now();
  const wait = () => {
    if (pathOf(window.location.href) !== INDEX_PATH || performance.now() - start > 2000) setRestoration('auto');
    else setTimeout(wait, 50);
  };
  setTimeout(wait, 50);
};

const canMorph = () => typeof document !== 'undefined' && 'startViewTransition' in document && motionAllowed();

const SWELL = ['--nf-motion-swell-duration', '--nf-motion-swell-easing'] as const;
const VT_SWELL = ['--demo-vt-duration', '--demo-vt-easing'] as const;

/**
 * Sets <html data-demo-vt> and removes it once the view transition has run (or never started).
 * themed: an element inside the demo's theme (the card's loading ground, or the demo): the stage moves with the
 * swell of that theme, not the docs site's.
 */
function markTransition(dir: 'open' | 'close', themed?: Element | null) {
  const root = document.documentElement;
  root.setAttribute(VT_ATTR, dir);
  const cs = themed ? getComputedStyle(themed) : null;
  SWELL.forEach((p, i) => {
    const v = cs?.getPropertyValue(p).trim();
    if (v) root.style.setProperty(VT_SWELL[i], v);
    else root.style.removeProperty(VT_SWELL[i]);
  });
  const start = performance.now();
  let seen = false;
  const tick = () => {
    const running = document
      .getAnimations()
      .some((a) => (a.effect as KeyframeEffect | null)?.pseudoElement?.startsWith('::view-transition') ?? false);
    if (running) seen = true;
    if ((seen && !running) || performance.now() - start > 4000) {
      root.removeAttribute(VT_ATTR);
      setRestoration('auto');
      VT_SWELL.forEach((p) => root.style.removeProperty(p));
    } else setTimeout(tick, 50);
  };
  setTimeout(tick, 50);
}

if (typeof window !== 'undefined') {
  // Browser back / forward between the list and a demo: the router runs the view transition again (reversed on back)
  window.addEventListener('popstate', () => {
    const to = pathOf(window.location.href);
    const leavingDemo = !!document.querySelector('.demo') && to === INDEX_PATH;
    if (!canMorph()) return;
    if (!leavingDemo && demos.some((d) => to.startsWith(`${INDEX_PATH}/${d.slug}`))) rememberListScroll();
    const entering = document.querySelector('.demo-index') ? demos.find((d) => to === `${INDEX_PATH}/${d.slug}`) : undefined;
    if (leavingDemo) markTransition('close', document.querySelector('.demo'));
    else if (entering) markTransition('open', waitOf(entering.slug));
  });
  // The demo's link back to the list (a router link with viewTransition, DemoShell): the transition runs closing.
  // Capture: the direction is on <html> before the router starts the transition; the navigation itself is the link's
  document.addEventListener(
    'click',
    (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]');
      const toList = a instanceof HTMLAnchorElement && !!a.closest('.demo') && pathOf(a.href) === INDEX_PATH;
      if (toList && canMorph()) markTransition('close', a!.closest('.demo'));
    },
    true,
  );
}

/** Live, scaled-down first view of a demo (its own document, so its own theme). Decorative. */
function DemoThumb({ demo }: { demo: DemoEntry }) {
  const { slug, theme, scene } = demo;
  const box = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  // during the router's view transition to or from this demo (any of its pages): this thumbnail is the stage.
  // The context, not useViewTransitionState: that one needs a data router (the page also renders in a MemoryRouter)
  const vt = useContext(ViewTransitionContext);
  const own = (l: { pathname: string }) => {
    const p = pathOf(l.pathname);
    return p === `${INDEX_PATH}/${slug}` || p.startsWith(`${INDEX_PATH}/${slug}/`);
  };
  const stage = vt.isTransitioning && (own(vt.currentLocation) || own(vt.nextLocation));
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
    <div ref={box} className="demo-index__thumb" data-loaded={loaded || undefined} data-stage={stage || undefined} aria-hidden="true" inert>
      {/* until the page has painted: the ground of the demo's scene (its theme × mode) and one line */}
      <span className="demo-index__wait" data-slug={slug} data-theme={theme} data-mode={demoStartMode(theme, slug)}>
        <span className="demo-index__skeleton" />
        <span className="demo-index__scene">{scene}</span>
      </span>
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

/** Card link: plain click = the demo's chunk first, then the router's view transition into it. */
function DemoCard({ demo }: { demo: DemoEntry }) {
  const navigate = useNavigate();
  const to = `${INDEX_PATH}/${demo.slug}`;
  const open = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    rememberListScroll(true);
    if (!canMorph()) return;
    e.preventDefault();
    // while the chunk loads: the card stays pressed (cleared before the transition takes its picture)
    const card = e.currentTarget;
    card.setAttribute('data-pending', '');
    // the chunk in hand: the demo renders in the transition's update (list.ts Page: no loading screen).
    // A slow network: after 1s the page switches anyway (the loading screen, then the demo)
    await Promise.race([demo.load().catch(() => {}), new Promise((r) => setTimeout(r, 1000))]);
    card.removeAttribute('data-pending');
    markTransition('open', waitOf(demo.slug));
    void navigate(to, { viewTransition: true });
  };
  return (
    <RouterLink to={to} className="demo-index__card" onClick={open} onPointerEnter={() => void demo.load().catch(() => {})} onFocus={() => void demo.load().catch(() => {})}>
      <DemoThumb demo={demo} />
      <span className="demo-index__body">
        <span className="demo-index__name">
          {demo.name}
          <span className="demo-index__ja">{demo.nameJa}</span>
        </span>
        <span className="demo-index__meta">Theme：{themeDefinitions[demo.theme].label}｜{demo.site}</span>
      </span>
    </RouterLink>
  );
}

/** Demo list: a live thumbnail per demo. */
export function DemosIndex() {
  useEffect(() => {
    queueMicrotask(() => {
      const y = listScrollY;
      listScrollY = null;
      if (y !== null) window.scrollTo({ top: y, behavior: 'instant' });
      // the stage card still off screen (a resized window, a demo opened by its URL): bring it to the middle
      const stage = document.querySelector('.demo-index__thumb[data-stage]');
      const r = stage?.getBoundingClientRect();
      if (stage && r && (r.bottom < 0 || r.top > window.innerHeight)) stage.scrollIntoView({ block: 'center', behavior: 'instant' });
      // no transition back (reduced motion, paused, no API): the browser's restoration on again after this frame
      if (y !== null && !document.documentElement.hasAttribute(VT_ATTR)) requestAnimationFrame(() => requestAnimationFrame(() => setRestoration('auto')));
    });
  }, []);
  return (
    <>
      <PageHeader title="Demos" lead="Theme ごとのサイト・ダッシュボードのサンプル。" meta={routeMeta['/demos']} />
      {/* field principles: same block as the .mdx pages (h2「原則」+ list, h3「問い」+ list) */}
      <div className="doc-heading-row" data-level="h2">
        <h2 id="原則" className="doc-heading">
          原則
        </h2>
      </div>
      <ul>
        <li>
          デモは、1つの Theme の情景を1つのサイトで通して見せる（<RouterLink to={principleLinks[1]}>原則 1</RouterLink>）。
        </li>
        <li>
          部品と Effect はライブラリのものを使う。デモの CSS に許すのは、装飾とレイアウトの例外だけ（<RouterLink to={principleLinks[2]}>原則 2</RouterLink>）。
        </li>
      </ul>
      <div className="doc-heading-row" data-level="h3">
        <h3 id="問い" className="doc-heading">
          問い
        </h3>
      </div>
      <ul>
        <li>このデモから、Theme の情景が伝わるか。</li>
      </ul>
      <ul className="demo-index">
        {demos.map((d) => (
          <li key={d.slug}>
            <DemoCard demo={d} />
          </li>
        ))}
      </ul>
    </>
  );
}

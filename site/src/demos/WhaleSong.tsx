import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { anchorTarget, landOnAnchor, startViewTransition } from '@nf/motion';
import { Button } from '@nf/components/Button';
import { Footer } from '@nf/components/Footer';
import { Header } from '@nf/components/Header';
import { useReveal } from '@nf/components/Reveal';
import { Navigation } from '@nf/components/Navigation';
import { ToastProvider, createToaster } from '@nf/components/Toast';
import { DemoShell } from './DemoShell';
import { pageOf, pages, wsHref, wsPath, WS_ROOT, type WsPage } from './whale-song/shared';
import { TopPage } from './whale-song/TopPage';
import { ResearchPage } from './whale-song/ResearchPage';
import { WhalesPage } from './whale-song/WhalesPage';
import { ToursPage } from './whale-song/ToursPage';
import { AboutPage } from './whale-song/AboutPage';
import './whale-song/whaleSong.css';

/*
 * Whale Song (鯨の歌): a fictional foundation for whale research and whale watching. Theme: ocean.
 * Five pages under /demos/whale-song. Links between them move with a view transition (startViewTransition):
 * out settle, in surface (motion.css). None under prefers-reduced-motion or while paused.
 */

const wsToaster = createToaster();

/** Depth gauge: scroll progress shown as depth (decorative). */
const MAX_DEPTH = 1000;
function DepthGauge() {
  const ref = useRef<HTMLDivElement>(null);
  const [depth, setDepth] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ref.current?.style.setProperty('--ws-depth', String(p));
      setDepth(Math.round((p * MAX_DEPTH) / 10) * 10);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  const zone = depth < 200 ? '表層' : depth < 600 ? '中深層' : '深層';
  return (
    <div ref={ref} className="ws-depth" aria-hidden="true">
      <span className="ws-depth__value">{depth}<small>m</small></span>
      <span className="ws-depth__track"><span className="ws-depth__thumb" /></span>
      <span className="ws-depth__zone">{zone}</span>
      {/* SP: a thin progress bar under the header, with the depth */}
      <span className="ws-depth__bar" />
      <span className="ws-depth__bar-value">{depth}m</span>
    </div>
  );
}

/** Sections of the former one-page site that moved to another page: old links (#support) still arrive. */
const moved: Record<string, string> = {
  support: wsHref('about', 'support'),
  faq: wsHref('about', 'faq'),
  volunteer: wsHref('about', 'volunteer'),
  report: wsHref('about', 'report'),
  contact: wsHref('about', 'contact'),
};

/** Resolves the view transition's update once the new page has been drawn and scrolled. */
let arrived: (() => void) | null = null;

/** Layers that close when a link in them is followed (full-screen menu, Sheet): kept out of the old page's picture. */
const CLOSING_LAYERS = '.nf-header__menu, .nf-sheet';
/** Name of a closing layer in the view transition (whaleSong.css): its own picture, not part of the old page. */
const CLOSING_NAME = 'ws-closing';
/**
 * Resolves once the closing layers are half gone (or removed), or after `limit` ms.
 * The one left is given CLOSING_NAME for the transition.
 */
function layersHalfClosed(limit = 600) {
  return new Promise<HTMLElement | null>((resolve) => {
    const start = performance.now();
    const check = () => {
      const left = [...document.querySelectorAll<HTMLElement>(CLOSING_LAYERS)];
      // half: faded under 0.5, or its exit move (a Sheet slides) past halfway
      const half = left.every((el) => {
        if (Number(getComputedStyle(el).opacity) < 0.5) return true;
        const moves = el.getAnimations();
        return moves.length > 0 && moves.every((a) => (a.effect?.getComputedTiming().progress ?? 1) >= 0.5);
      });
      if (half || performance.now() - start > limit) {
        const layer = left[0] ?? null;
        if (layer) layer.style.viewTransitionName = CLOSING_NAME;
        resolve(layer);
      } else requestAnimationFrame(check);
    };
    check();
  });
}

/** A move is in progress (from the click until the view transition ends): further clicks are dropped. */
let moving = false;

/** Moves to another Whale Song page inside a view transition, once an open menu / Sheet is half closed. */
function useWsNavigate() {
  const navigate = useNavigate();
  return useCallback(
    async (to: string, replace = false) => {
      if (moving) return;
      moving = true;
      let layer: HTMLElement | null = null;
      try {
        layer = await layersHalfClosed();
        await startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              const done = () => {
                clearTimeout(limit);
                arrived = null;
                resolve();
              };
              // the page did not arrive (an error): let the transition end
              const limit = window.setTimeout(done, 1000);
              arrived = done;
              navigate(to, { replace });
            }),
        );
        // the #section of the new page: lands once the transition has ended
        const hash = to.split('#')[1];
        if (hash) landOnAnchor(`#${hash}`);
      } finally {
        layer?.style.removeProperty('view-transition-name');
        moving = false;
      }
    },
    [navigate],
  );
}

/** One page's content: its .nf-reveal elements appear on scroll (a new page = a new observer). */
function PageBody({ children }: { children: ReactNode }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className="ws-page">{children}</div>;
}

/** Scroll to `target` (below the sticky header: scroll-padding-top) at once. */
const scrollToTarget = (target: HTMLElement) => target.scrollIntoView({ block: 'start', behavior: 'instant' });

export default function WhaleSong() {
  const location = useLocation();
  const path = wsPath(location.pathname) ?? WS_ROOT;
  const page: WsPage = pageOf(path);
  const go = useWsNavigate();

  // links to another page of the site: a view transition instead of a reload
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      const to = url.origin === window.location.origin ? wsPath(url.pathname) : null;
      if (!to) return;
      if (to === wsPath(window.location.pathname)) {
        if (url.hash) return; // same page: the browser scrolls (useAnchorLanding in DemoShell)
        e.preventDefault();
        window.scrollTo({ top: 0 });
        return;
      }
      e.preventDefault();
      void go(`${to}${url.hash}`);
    };
    // while a move is in progress: no clicks reach the page
    const hold = (e: MouseEvent) => {
      if (!moving) return;
      e.preventDefault();
      e.stopPropagation();
    };
    document.addEventListener('click', hold, true);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', hold, true);
      document.removeEventListener('click', onClick);
    };
  }, [go]);

  // arrival on a page: the #section (also when the URL is opened directly), else the top. Runs after DemoShell's scroll reset.
  // only a new page (path): a new hash on the same page has been scrolled by the browser
  const hashRef = useRef(location.hash);
  hashRef.current = location.hash;
  const shownPath = useRef<string | null>(null);
  const redirected = useRef(false);
  useEffect(() => {
    // null = opened here; the same path again = StrictMode's second run of the first effect
    const first = shownPath.current === null || shownPath.current === path;
    shownPath.current = path;
    const hash = hashRef.current;
    if (first && page === 'top' && moved[hash.slice(1)]) {
      if (!redirected.current) void go(wsPath(moved[hash.slice(1)].split('#')[0])! + hash, true);
      redirected.current = true;
      return;
    }
    const target = hash ? anchorTarget(hash) : null;
    if (target) {
      scrollToTarget(target);
      // again after the first frame and after the fonts load
      requestAnimationFrame(() => scrollToTarget(target));
      if (first) void document.fonts?.ready.then(() => scrollToTarget(target));
    } else if (!first) window.scrollTo({ top: 0, behavior: 'instant' });
    if (!first) document.getElementById('ws-main')?.focus({ preventScroll: true });
    arrived?.();
    // opened here (no transition); after a move, useWsNavigate lands
    if (target && first) landOnAnchor(target);
  }, [path, page, go]);

  const current = pages.find((p) => p.page === page)!;
  return (
    <DemoShell theme="ocean" motion name="whale-song" title={current.title}>
      <ToastProvider toaster={wsToaster} label="鯨の歌財団の通知">
        <div className="ws" data-page={page}>
          <Header
            className="ws-header"
            menu="always"
            logo={
              <a href={wsHref()} className="ws-logo" aria-current={page === 'top' ? 'page' : undefined}>
                Whale Song<span className="ws-logo__ja">鯨の歌財団</span>
              </a>
            }
            navigation={
              <Navigation
                items={pages.map((p) => ({ label: p.label, href: wsHref(p.slug), current: p.page === page }))}
              />
            }
            actions={<Button size="s" nativeButton={false} render={<a href={wsHref('tours', 'reserve')} />}>予約</Button>}
            drawerActions={<Button nativeButton={false} render={<a href={wsHref('tours', 'reserve')} />}>ウォッチングを予約</Button>}
            skipTo="#ws-main"
          />
          <DepthGauge />

          <main id="ws-main" tabIndex={-1} className="demo-main">
            <PageBody key={page}>
              {page === 'top' && <TopPage />}
              {page === 'research' && <ResearchPage />}
              {page === 'whales' && <WhalesPage />}
              {page === 'tours' && <ToursPage hash={location.hash} />}
              {page === 'about' && <AboutPage />}
            </PageBody>
          </main>

          <Footer
            logo={
              <a href={wsHref()} className="ws-logo">
                Whale Song<span className="ws-logo__ja">鯨の歌財団</span>
              </a>
            }
            description="鯨の声を聴き、記録し、海に返す。"
            groups={[
              { title: '活動', links: [{ label: '歌を聴く', href: wsHref('', 'listen') }, { label: '研究', href: wsHref('research') }, { label: '尾びれの図鑑', href: wsHref('whales') }, { label: 'ウォッチング', href: wsHref('tours') }] },
              { title: '参加する', links: [{ label: '支援する', href: wsHref('about', 'support') }, { label: '海からの便り', href: wsHref('', 'letter') }, { label: 'ボランティア', href: wsHref('about', 'volunteer') }] },
              { title: '財団について', links: [{ label: '財団について', href: wsHref('about') }, { label: '年次報告', href: wsHref('about', 'report') }, { label: 'お問い合わせ', href: wsHref('about', 'contact') }] },
            ]}
            copyright={
              <>
                © 2026 Whale Song Foundation<span className="demo-fiction">鯨の歌財団と、登場する団体・人物の名前はすべて架空です。Nature Fusion Design System のデモ。</span>
              </>
            }
          />
        </div>
      </ToastProvider>
    </DemoShell>
  );
}

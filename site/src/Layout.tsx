import { useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';
import { Popover } from '@base-ui/react/popover';
import { Link, NavLink, Outlet, useHref, useLocation, useNavigate } from 'react-router';
import { anchorRedirects, DEMOS_AFTER, sectionHome, sectionOf, sections, type Section } from './nav';
import { CloseIcon, MenuIcon } from '@nf/icons';
import { NatureTheme } from '@nf/themes';
import { useAnchorLanding, VIEW_TRANSITION_ATTRIBUTE } from '@nf/motion';
import { PageToc } from './PageToc';
import { SiteSearch } from './search/SiteSearch';
import { AppearancePopover, ModeSwitch, MotionSwitch, SwitchWithoutTransition, ThemeSwitch, useAppearance } from './Appearance';

/** Top-level links of the bar, in the order of the hierarchy (nav.ts). Playground sits apart, on the right. */
const barLinks: { key: string; to: string; label: ReactNode }[] = sections.flatMap((s) => [
  { key: s.id, to: sectionHome(s), label: s.label },
  ...(s.id === DEMOS_AFTER ? [{ key: 'demos', to: '/demos', label: 'Demos' }] : []),
]);
const playgroundLabel = (
  <>
    Playground<span className="site-sections__beta">Beta</span>
  </>
);
/**
 * pc: links that do not fit go into "その他", in this order: from the end of the hierarchy (Guidelines → Assets → Demos),
 * then Icons (準備中) and Themes. Principles always stays.
 * Links not listed follow from the end of the bar, so new sections never push the bar wider.
 */
const OVERFLOW_ORDER = ['guidelines', 'assets', 'demos', 'icons', 'themes', 'effects'];
/** Sent to "その他" last, only when nothing else is left to send (large text): the top of the hierarchy. */
const SENT_LAST = ['principles'];
const overflowOrder = [...OVERFLOW_ORDER, ...barLinks.map((l) => l.key).filter((k) => !OVERFLOW_ORDER.includes(k)).reverse()].filter(
  (k) => !SENT_LAST.includes(k),
);

/**
 * Room kept free in the bar (px). A link goes into "その他" when the bar would be fuller than `available - NAV_SLACK`,
 * not only when it would overflow: a font swap, a Theme's label width or one more character in a label stays inside the
 * bar instead of moving a link at random. 24px = about one link's padding; with the 8px link padding at pc widths (site.css),
 * the bar at 1280 shows Icons and Themes with 50px or more to spare (it was 9px).
 * Rule: shown links + "その他" (if any) + gaps <= bar width - NAV_SLACK.
 */
const NAV_SLACK = 24;

/**
 * Keys of bar links that do not fit the nav (pc only; SP / tablet use the toggle menu).
 * `active`: the section being read stays in the bar; the others go to "その他" first (it goes last, before the top of the hierarchy).
 * `playgroundOut`: even "その他" alone does not fit (large text on a narrow bar), so Playground goes into "その他" too.
 */
function useOverflow(nav: React.RefObject<HTMLElement | null>, measure: React.RefObject<HTMLElement | null>, active?: string) {
  const [hidden, setHidden] = useState<string[]>([]);
  const [playgroundOut, setPlaygroundOut] = useState(false);
  const playgroundOutRef = useRef(false);
  useLayoutEffect(() => {
    const navEl = nav.current;
    const measureEl = measure.current;
    if (!navEl || !measureEl) return;
    const pc = window.matchMedia('(min-width: 1024px)');
    const update = () => {
      if (!pc.matches) {
        playgroundOutRef.current = false;
        setPlaygroundOut(false);
        return setHidden((h) => (h.length ? [] : h));
      }
      const gap = parseFloat(getComputedStyle(navEl).columnGap) || 0;
      const widths = new Map([...measureEl.children].map((el) => [(el as HTMLElement).dataset.key!, (el as HTMLElement).offsetWidth]));
      // the room as if Playground were in the bar: adding back its width when it is out, so the choice does not flip back and forth
      const headerGap = parseFloat(getComputedStyle(navEl.parentElement ?? navEl).columnGap) || 0;
      const playgroundRoom = playgroundOutRef.current ? (widths.get('__playground') ?? 0) + headerGap : 0;
      const available = navEl.clientWidth - playgroundRoom - NAV_SLACK;
      const moreWidth = (widths.get('__more') ?? 0) + gap;
      const total = (keys: string[]) => keys.reduce((sum, k) => sum + (widths.get(k) ?? 0) + gap, -gap);
      const shown = barLinks.map((l) => l.key);
      const out: string[] = [];
      const order = active && overflowOrder.includes(active) ? [...overflowOrder.filter((k) => k !== active), active] : overflowOrder;
      for (const k of order) {
        if (total(shown) + (out.length ? moreWidth : 0) <= available) break;
        shown.splice(shown.indexOf(k), 1);
        out.push(k);
        if (total(shown) + moreWidth <= available) break;
      }
      // last resort (large text on a narrow bar): the top of the hierarchy goes too, "その他" alone stays in the bar
      for (const k of SENT_LAST) {
        if (total(shown) + (out.length ? moreWidth : 0) <= available) break;
        shown.splice(shown.indexOf(k), 1);
        out.push(k);
      }
      // a wide link sent late can leave room for a narrower one sent before it: put back, from the last sent, what fits
      for (const k of [...out].reverse()) {
        const back = barLinks.map((l) => l.key).filter((x) => shown.includes(x) || x === k);
        if (total(back) + (out.length > 1 ? moreWidth : 0) > available) continue;
        shown.splice(0, shown.length, ...back);
        out.splice(out.indexOf(k), 1);
      }
      playgroundOutRef.current = !shown.length && moreWidth - gap > available;
      setPlaygroundOut(playgroundOutRef.current);
      setHidden((h) => (h.join() === out.join() ? h : out));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(navEl.parentElement ?? navEl);
    // the links' own widths (text size, font load): the header's size may stay the same
    ro.observe(measureEl);
    pc.addEventListener('change', update);
    return () => {
      ro.disconnect();
      pc.removeEventListener('change', update);
    };
  }, [nav, measure, active]);
  return { hidden, playgroundOut };
}

const barClass = (active: boolean) => `site-sections__link${active ? ' active' : ''}`;

/** Pages of a section; groups (Components: サイト用・ダッシュボード用) get a label. */
function PageList({ section, className }: { section: Section; className?: string }) {
  // unique per list: the sidebar and the SP menu can both be in the DOM
  const uid = useId();
  return (
    <div className={className}>
      {section.groups.map((g, i) => (
        <div key={g.label ?? i} className="site-page-group">
          {g.label && (
            <p id={`${uid}-group-${i}`} className="site-page-group__label">
              {g.label}
            </p>
          )}
          <ul aria-labelledby={g.label ? `${uid}-group-${i}` : undefined}>
            {g.pages.map((p) => (
              <li key={p.path}>
                <NavLink to={p.path} end viewTransition>
                  {p.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Layout() {
  const { pathname, search, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const current = sectionOf(pathname);
  /** Key of the bar link for this page (section id, or demos). */
  const activeKey = current?.id ?? (pathname.startsWith('/demos') ? 'demos' : undefined);
  const { mode, setMode, theme, setTheme } = useAppearance();
  const navRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  // in-page links: smooth scroll + emphasis of the landed heading; moves between pages: view transitions (router links)
  useAnchorLanding();
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute(VIEW_TRANSITION_ATTRIBUTE, '');
    return () => root.removeAttribute(VIEW_TRANSITION_ATTRIBUTE);
  }, []);

  // Tab: the page jumps to the focused control. The smooth scroll above is for in-page links; on Tab it leaves the focus off
  // the screen while it runs, and all the way when the key is held (2.4.7). Off until another key or 150ms, as in DemoShell:
  // the focus moves right after keydown, but a little later when Tab goes round from one end of the page to the other
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const smooth = () => {
      clearTimeout(timer);
      root.style.removeProperty('scroll-behavior');
    };
    const onKey = (e: KeyboardEvent) => {
      smooth();
      if (e.key !== 'Tab') return;
      root.style.scrollBehavior = 'auto';
      timer = window.setTimeout(smooth, 150);
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      smooth();
    };
  }, []);

  // SP / tablet menu: Esc closes it and returns focus to the menu button. Focus that leaves the header (Tab past the last
  // item) closes it too: the menu lies over the page and would hide the focused control (2.4.11)
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onFocus = (e: FocusEvent) => {
      if (!(e.target instanceof Element && e.target.closest('.site-header'))) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onFocus);
    };
  }, [menuOpen]);
  // the link of the page already open: the path does not change, so the effect on pathname does not close the menu.
  // defaultPrevented = the router took the click (not one that opens a new tab)
  const here = useHref(pathname);
  const onMenuClick = (e: ReactMouseEvent) => {
    if (!menuOpen || !e.defaultPrevented || !(e.target instanceof Element)) return;
    if (e.target.closest('a')?.getAttribute('href') !== here) return;
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };
  const { hidden, playgroundOut } = useOverflow(navRef, measureRef, activeKey);
  const [moreOpen, setMoreOpen] = useState(false);
  const playgroundActive = pathname.startsWith('/playground');
  // Playground counts only when it is in その他 (large text on a narrow bar, e.g. 1024 at 200%)
  const moreActive = (!!activeKey && hidden.includes(activeKey)) || (playgroundOut && playgroundActive);
  // everything fits again (window widened while open): close, so no empty box is left
  useEffect(() => {
    if (!hidden.length && !playgroundOut) setMoreOpen(false);
  }, [hidden.length, playgroundOut]);

  // headings that moved to another page (nav.ts anchorRedirects)
  useLayoutEffect(() => {
    let id = hash;
    try {
      id = decodeURIComponent(hash);
    } catch {}
    const to = anchorRedirects[pathname + id];
    if (!to) return;
    const [toPath, toHash] = to.split('#');
    navigate({ pathname: toPath, search, hash: toHash ? `#${toHash}` : '' }, { replace: true });
  }, [pathname, search, hash, navigate]);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
    // #section: the page's heading scrolls itself into view once loaded (docs/index.tsx DocHeading)
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    // long sidebar (Components): bring the current page into the list's view, without moving the page
    const sidebar = sidebarRef.current;
    const active = sidebar?.querySelector<HTMLElement>('a.active');
    if (sidebar && active) {
      const top = active.getBoundingClientRect().top - sidebar.getBoundingClientRect().top + sidebar.scrollTop;
      if (top < sidebar.scrollTop || top + active.offsetHeight > sidebar.scrollTop + sidebar.clientHeight)
        sidebar.scrollTop = top - sidebar.clientHeight / 2;
    }
  }, [pathname]);

  return (
    <>
      <SwitchWithoutTransition mode={mode} theme={theme} />
      <NatureTheme theme={theme} mode={mode}>
        <div className="site">
          <a className="site-skip" href="#main">本文へスキップ</a>

          <header className="site-header">
            {/* the logo and search: one group on the top page (home.css); elsewhere display: contents */}
            <div className="site-header__brand">
              <Link to="/" className="site-logo">
                Nature Fusion <span>Design System</span>
              </Link>
              <SiteSearch />
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              className="site-menu-button"
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {/* large text on a narrow screen: the icon only (site.css), the label stays the button's name */}
              {menuOpen ? <CloseIcon size={20} className="site-menu-button__icon site-header-icon" /> : <MenuIcon size={20} className="site-menu-button__icon site-header-icon" />}
              <span className="site-menu-button__label">{menuOpen ? '閉じる' : 'メニュー'}</span>
            </button>
            <nav ref={navRef} id="site-nav" className="site-sections" data-open={menuOpen} aria-label="セクション" onClick={onMenuClick}>
              {/* widths of every link, for the pc overflow (not shown, not read) */}
              <div ref={measureRef} className="site-sections__measure" aria-hidden="true" inert>
                {barLinks.map((l) => (
                  <span key={l.key} data-key={l.key} className="site-sections__link">
                    {l.label}
                  </span>
                ))}
                <span data-key="__more" className="site-sections__link">その他</span>
                <span data-key="__playground" className="site-sections__link site-sections__playground">
                  {playgroundLabel}
                </span>
              </div>
              {/* SP / tablet: the entry pages first */}
              <div className="site-sections__quick">
                <NavLink to="/principles/about">About</NavLink>
                <NavLink to="/principles/getting-started">Getting started</NavLink>
              </div>
              {barLinks
                .filter((l) => !hidden.includes(l.key))
                .map((l) => (
                  <Link key={l.key} to={l.to} viewTransition className={barClass(l.key === activeKey)} aria-current={l.key === activeKey ? 'true' : undefined}>
                    {l.label}
                  </Link>
                ))}
              {/* pc: links that do not fit */}
              <Popover.Root open={moreOpen} onOpenChange={setMoreOpen}>
                <Popover.Trigger className="site-sections__link site-sections__more" data-hidden={!hidden.length || undefined} data-active={moreActive || undefined}>
                  その他
                </Popover.Trigger>
                <Popover.Portal>
                  {/* always below the button, never beside it over the bar: a long list (large text, low window) scrolls inside (site.css .site-more) */}
                  <Popover.Positioner
                    side="bottom"
                    align="end"
                    sideOffset={8}
                    collisionAvoidance={{ side: 'none', fallbackAxisSide: 'none' }}
                    className="site-appearance__positioner"
                  >
                    <Popover.Popup className="site-more">
                      <Popover.Title className="site-visually-hidden">その他のセクション</Popover.Title>
                      <ul>
                        {barLinks
                          .filter((l) => hidden.includes(l.key))
                          .map((l) => (
                            <li key={l.key}>
                              <Link to={l.to} viewTransition className={barClass(l.key === activeKey)} aria-current={l.key === activeKey ? 'true' : undefined} onClick={() => setMoreOpen(false)}>
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        {playgroundOut && (
                          <li>
                            {/* the same current mark as the section links above (aria-current="true" + .active) */}
                            <Link
                              to="/playground"
                              viewTransition
                              className={`${barClass(playgroundActive)} site-sections__playground`}
                              aria-current={playgroundActive ? 'true' : undefined}
                              onClick={() => setMoreOpen(false)}
                            >
                              {playgroundLabel}
                            </Link>
                          </li>
                        )}
                      </ul>
                    </Popover.Popup>
                  </Popover.Positioner>
                </Popover.Portal>
              </Popover.Root>
              {/* SP / tablet: Playground apart from the sections */}
              <NavLink to="/playground" className="site-sections__link site-sections__playground" data-sp>
                {playgroundLabel}
              </NavLink>
              {/* SP / tablet: switches inside the menu, above the (long) page list */}
              <div className="site-sections__theme">
                <div className="site-sections__row">
                  <span className="site-appearance__label" aria-hidden="true">テーマ</span>
                  <ThemeSwitch theme={theme} onChange={setTheme} />
                </div>
                <div className="site-sections__row">
                  <span className="site-appearance__label" aria-hidden="true">モード</span>
                  <ModeSwitch mode={mode} theme={theme} onChange={setMode} />
                </div>
                <div className="site-sections__row">
                  <span className="site-appearance__label" aria-hidden="true">動き</span>
                  <MotionSwitch />
                </div>
              </div>
              {/* SP: the page list of the current section, opened on demand */}
              {current && (
                <details key={current.id} className="site-sections__pages">
                  <summary>{current.label} のページ</summary>
                  <PageList section={current} />
                </details>
              )}
            </nav>
            {/* pc: Playground apart from the sections */}
            <NavLink to="/playground" className="site-sections__link site-sections__playground" data-pc data-out={playgroundOut || undefined}>
              {playgroundLabel}
            </NavLink>
            {/* pc: switches in a popover */}
            <div className="site-appearance-slot">
              <AppearancePopover mode={mode} theme={theme} onModeChange={setMode} onThemeChange={setTheme} />
            </div>
          </header>

          {menuOpen && <div className="site-menu-scrim" aria-hidden="true" onClick={() => setMenuOpen(false)} />}

          <div className="site-body" data-has-sidebar={!!current} data-wide={pathname.startsWith('/playground') || undefined}>
            {current && (
              <nav ref={sidebarRef} className="site-sidebar" aria-label={`${current.label} のページ`}>
                <p className="site-sidebar__title">{current.label}</p>
                <PageList section={current} />
              </nav>
            )}
            <main ref={mainRef} id="main" className="site-main" tabIndex={-1}>
              <Outlet />
            </main>
            {current && <PageToc key={pathname} main={mainRef} />}
          </div>

          <footer className="site-footer">
            © Nature Fusion Design System
            {/* written by the site build (site/vite.config.ts) */}
            <a className="site-footer__link" href={`${import.meta.env.BASE_URL}licenses.txt`}>
              サードパーティのライセンス
            </a>
          </footer>
        </div>
      </NatureTheme>
    </>
  );
}

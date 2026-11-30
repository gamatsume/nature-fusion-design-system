import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Popover } from '@base-ui/react/popover';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { sections } from './nav';
import { NatureTheme } from '@nf/themes';
import { AppearancePopover, ModeSwitch, SwitchWithoutTransition, ThemeSwitch, useAppearance } from './Appearance';

/** Top-level links of the bar. */
const barLinks: { key: string; to: string; label: ReactNode }[] = [
  ...sections.map((s) => ({ key: s.id, to: `/${s.id}`, label: s.label })),
  { key: 'demos', to: '/demos', label: 'Demos' },
  {
    key: 'playground',
    to: '/playground',
    label: (
      <>
        Playground<span className="site-sections__beta">Beta</span>
      </>
    ),
  },
];
/**
 * pc: links that do not fit go into "その他", in this order (reference first: least visited).
 * Links not listed follow from the end of the bar, so new sections never push the bar wider.
 */
const OVERFLOW_ORDER = ['assets', 'guides', 'principles', 'playground', 'effects'];
const overflowOrder = [...OVERFLOW_ORDER, ...barLinks.map((l) => l.key).filter((k) => !OVERFLOW_ORDER.includes(k)).reverse()];

/** Keys of bar links that do not fit the nav (pc only; SP / tablet use the toggle menu). */
function useOverflow(nav: React.RefObject<HTMLElement | null>, measure: React.RefObject<HTMLElement | null>) {
  const [hidden, setHidden] = useState<string[]>([]);
  useLayoutEffect(() => {
    const navEl = nav.current;
    const measureEl = measure.current;
    if (!navEl || !measureEl) return;
    const pc = window.matchMedia('(min-width: 1024px)');
    const update = () => {
      if (!pc.matches) return setHidden((h) => (h.length ? [] : h));
      const gap = parseFloat(getComputedStyle(navEl).columnGap) || 0;
      const widths = new Map([...measureEl.children].map((el) => [(el as HTMLElement).dataset.key!, (el as HTMLElement).offsetWidth]));
      const available = navEl.clientWidth;
      const moreWidth = (widths.get('__more') ?? 0) + gap;
      const total = (keys: string[]) => keys.reduce((sum, k) => sum + (widths.get(k) ?? 0) + gap, -gap);
      const shown = barLinks.map((l) => l.key);
      const out: string[] = [];
      for (const k of overflowOrder) {
        if (total(shown) + (out.length ? moreWidth : 0) <= available) break;
        shown.splice(shown.indexOf(k), 1);
        out.push(k);
        if (total(shown) + moreWidth <= available) break;
      }
      setHidden((h) => (h.join() === out.join() ? h : out));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(navEl.parentElement ?? navEl);
    pc.addEventListener('change', update);
    return () => {
      ro.disconnect();
      pc.removeEventListener('change', update);
    };
  }, [nav, measure]);
  return hidden;
}

export function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = sections.find((s) => pathname.startsWith(`/${s.id}`));
  const { mode, setMode, theme, setTheme } = useAppearance();
  const navRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const hidden = useOverflow(navRef, measureRef);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreActive = hidden.some((k) => pathname.startsWith(`/${k}`));

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
    // #section: the page's heading scrolls itself into view once loaded (docs/index.tsx DocHeading)
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <SwitchWithoutTransition mode={mode} theme={theme} />
      <NatureTheme theme={theme} mode={mode}>
        <div className="site">
          <a className="site-skip" href="#main">本文へスキップ</a>

          <header className="site-header">
            <Link to="/" className="site-logo">
              Nature Fusion <span>Design System</span>
            </Link>
            <button
              type="button"
              className="site-menu-button"
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? '閉じる' : 'メニュー'}
            </button>
            <nav ref={navRef} id="site-nav" className="site-sections" data-open={menuOpen} aria-label="セクション">
              {/* widths of every link, for the pc overflow (not shown, not read) */}
              <div ref={measureRef} className="site-sections__measure" aria-hidden="true" inert>
                {barLinks.map((l) => (
                  <span key={l.key} data-key={l.key} className="site-sections__link">
                    {l.label}
                  </span>
                ))}
                <span data-key="__more" className="site-sections__link">その他</span>
              </div>
              {barLinks
                .filter((l) => !hidden.includes(l.key))
                .map((l) => (
                  <NavLink key={l.key} to={l.to} className="site-sections__link">
                    {l.label}
                  </NavLink>
                ))}
              {/* pc: links that do not fit */}
              <Popover.Root open={moreOpen} onOpenChange={setMoreOpen}>
                <Popover.Trigger className="site-sections__link site-sections__more" data-hidden={!hidden.length || undefined} data-active={moreActive || undefined}>
                  その他
                </Popover.Trigger>
                <Popover.Portal>
                  <Popover.Positioner side="bottom" align="end" sideOffset={8} className="site-appearance__positioner">
                    <Popover.Popup className="site-more">
                      <Popover.Title className="site-visually-hidden">その他のセクション</Popover.Title>
                      <ul>
                        {barLinks
                          .filter((l) => hidden.includes(l.key))
                          .map((l) => (
                            <li key={l.key}>
                              <NavLink to={l.to} className="site-sections__link" onClick={() => setMoreOpen(false)}>
                                {l.label}
                              </NavLink>
                            </li>
                          ))}
                      </ul>
                    </Popover.Popup>
                  </Popover.Positioner>
                </Popover.Portal>
              </Popover.Root>
              {/* On SP the page list of the current section lives inside the menu */}
              {current && (
                <ul className="site-sections__pages">
                  {current.pages.map((p) => (
                    <li key={p.slug}>
                      <NavLink to={`/${current.id}/${p.slug}`}>{p.title}</NavLink>
                    </li>
                  ))}
                </ul>
              )}
              {/* SP / tablet: switches inside the menu */}
              <div className="site-sections__theme">
                <ThemeSwitch theme={theme} onChange={setTheme} />
                <ModeSwitch mode={mode} theme={theme} onChange={setMode} />
              </div>
            </nav>
            {/* pc: switches in a popover */}
            <div className="site-appearance-slot">
              <AppearancePopover mode={mode} theme={theme} onModeChange={setMode} onThemeChange={setTheme} />
            </div>
          </header>

          {menuOpen && <div className="site-menu-scrim" aria-hidden="true" onClick={() => setMenuOpen(false)} />}

          <div className="site-body" data-has-sidebar={!!current} data-wide={pathname.startsWith('/playground') || undefined}>
            {current && (
              <nav className="site-sidebar" aria-label={`${current.label} のページ`}>
                <p className="site-sidebar__title">{current.label}</p>
                <ul>
                  {current.pages.map((p) => (
                    <li key={p.slug}>
                      <NavLink to={`/${current.id}/${p.slug}`}>{p.title}</NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <main id="main" className="site-main" tabIndex={-1}>
              <Outlet />
            </main>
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

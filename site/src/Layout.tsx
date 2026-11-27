import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { sections } from './nav';
import { NatureTheme } from '@nf/themes';
import { AppearancePopover, ModeSwitch, SwitchWithoutTransition, ThemeSwitch, useAppearance } from './Appearance';

export function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = sections.find((s) => pathname.startsWith(`/${s.id}`));
  const { mode, setMode, theme, setTheme } = useAppearance();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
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
            <nav id="site-nav" className="site-sections" data-open={menuOpen} aria-label="セクション">
              {sections.map((s) => (
                <NavLink key={s.id} to={`/${s.id}`} className="site-sections__link">
                  {s.label}
                </NavLink>
              ))}
              <NavLink to="/demos" className="site-sections__link">
                Demos
              </NavLink>
              <NavLink to="/playground" className="site-sections__link">
                Playground<span className="site-sections__beta">Beta</span>
              </NavLink>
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

          <footer className="site-footer">© Nature Fusion Design System</footer>
        </div>
      </NatureTheme>
    </>
  );
}

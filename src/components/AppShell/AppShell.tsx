'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { breakpoints } from '../../tokens';
import { cx } from '../_shared/cx';
import './AppShell.css';

/* AppShell — Moss only: the page frame of a dashboard. Its look in other Themes is not guaranteed. */

/** viewport = at least the screen's height; the rail stays on screen while the page scrolls. auto = as tall as its content (a preview inside a page). */
export type AppShellHeight = 'viewport' | 'auto';

export interface AppShellProps {
  /** `<NavRail />`. 768px and up: the left column. Below: a bar stuck to the bottom of the screen. */
  nav?: ReactNode;
  /** `<AppHeader />` or `<Header />`: above the content, in the right column. One element. */
  header?: ReactNode;
  /** `<StatusBar />` or `<Footer />`: under the content. 768px and up: stuck to the bottom of the screen. One element. */
  status?: ReactNode;
  /** The content, inside the shell's <main>. */
  children: ReactNode;
  /** id of the <main> (target of the skip link). */
  mainId?: string;
  /** Target of the skip link at the very start of the shell (before the rail). Default: `#${mainId}` when mainId is set; none without it. */
  skipTo?: string;
  /** Default: 本文へスキップ. */
  skipLabel?: string;
  /** main = the page's main landmark. div = no landmark (a preview inside a page that has its own <main>). Default: main. */
  mainAs?: 'main' | 'div';
  /** Default: viewport. */
  height?: AppShellHeight;
  className?: string;
}

const TABLET_QUERY = `(min-width: ${breakpoints.tablet})`;
/** Height of what is stuck to the bottom of the screen (the bar below 768px, the status row from 768px): scroll-padding-bottom. */
const BOTTOM_VAR = '--nf-app-shell-bottom';

/** Moss only. Navigation rail + header + content + status row, laid out by CSS grid. */
export function AppShell({ nav, header, status, children, mainId, skipTo, skipLabel = '本文へスキップ', mainAs = 'main', height = 'viewport', className }: AppShellProps) {
  const skip = skipTo ?? (mainId ? `#${mainId}` : undefined);
  const navRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const Main = mainAs;
  useEffect(() => {
    if (height !== 'viewport') return;
    const root = document.documentElement;
    const mq = window.matchMedia(TABLET_QUERY);
    const write = () => {
      const el = (mq.matches ? statusRef.current : navRef.current)?.firstElementChild as HTMLElement | null | undefined;
      root.style.setProperty(BOTTOM_VAR, `${el?.offsetHeight ?? 0}px`);
    };
    write();
    const ro = new ResizeObserver(write);
    for (const el of [navRef.current?.firstElementChild, statusRef.current?.firstElementChild]) if (el) ro.observe(el);
    mq.addEventListener('change', write);
    return () => {
      ro.disconnect();
      mq.removeEventListener('change', write);
      root.style.removeProperty(BOTTOM_VAR);
    };
  }, [height, !!nav, !!status]);
  return (
    <div className={cx('nf-app-shell', className)} data-height={height}>
      {/* first in the Tab order: the rail (and, below 768px, the bar at the bottom) comes before the content in the DOM */}
      {skip && (
        <a className="nf-app-shell__skip" href={skip}>
          {skipLabel}
        </a>
      )}
      {nav && (
        <div ref={navRef} className="nf-app-shell__nav">
          {nav}
        </div>
      )}
      {header && <div className="nf-app-shell__header">{header}</div>}
      <Main id={mainId} className="nf-app-shell__main">
        {children}
      </Main>
      {status && (
        <div ref={statusRef} className="nf-app-shell__status">
          {status}
        </div>
      )}
    </div>
  );
}

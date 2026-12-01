'use client';
import { cloneElement, useEffect, useRef, type ReactElement, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './AppHeader.css';

export interface AppHeaderProps {
  /** App / page title. */
  title: ReactNode;
  /** Under the title: today's date, last update … */
  subtitle?: ReactNode;
  /** Heading level of the title. Default: 1. */
  headingLevel?: 1 | 2;
  /** Navigation links (AppHeaderLink). Wrapped in <nav aria-label={navLabel}>. */
  nav?: ReactNode;
  /** Name of the navigation landmark. Default: メイン. */
  navLabel?: string;
  /** Right end: ModeToggle, refresh, theme switch … */
  tools?: ReactNode;
  /** Stays at the top while scrolling. */
  sticky?: boolean;
  /** With sticky: the bar in the material (translucent, blurred, lit edge). Default: false (opaque). */
  material?: boolean;
  className?: string;
}

/**
 * Sticky headers on the page, in mount order. Only the first writes --nf-app-header-height;
 * when it leaves, the next one takes over (or the variable is removed).
 */
const stickyHeaders: { el: HTMLElement; write: () => void }[] = [];
const HEIGHT_VAR = '--nf-app-header-height';

/** Thin header for dashboards: title, navigation, tools. Width follows the grid (max-width + margin). */
export function AppHeader({ title, subtitle, headingLevel = 1, nav, navLabel = 'メイン', tools, sticky, material, className }: AppHeaderProps) {
  const Heading = `h${headingLevel}` as const;
  // sticky: its height (it wraps on narrow screens) goes to --nf-app-header-height, used as scroll-padding-top
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!sticky || !el) return;
    const root = document.documentElement;
    const entry = { el, write: () => root.style.setProperty(HEIGHT_VAR, `${el.offsetHeight}px`) };
    stickyHeaders.push(entry);
    const update = () => stickyHeaders[0] === entry && entry.write();
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      const wasFirst = stickyHeaders[0] === entry;
      stickyHeaders.splice(stickyHeaders.indexOf(entry), 1);
      if (!wasFirst) return;
      if (stickyHeaders.length) stickyHeaders[0].write();
      else root.style.removeProperty(HEIGHT_VAR);
    };
  }, [sticky]);
  return (
    <header ref={ref} className={cx('nf-app-header', className)} data-sticky={sticky || undefined} data-material={(sticky && material) || undefined}>
      <div className="nf-app-header__inner">
        <div className="nf-app-header__titles">
          <Heading className="nf-app-header__title">{title}</Heading>
          {subtitle && <p className="nf-app-header__subtitle">{subtitle}</p>}
        </div>
        {nav && (
          <nav className="nf-app-header__nav" aria-label={navLabel}>
            {nav}
          </nav>
        )}
        {tools && <div className="nf-app-header__tools">{tools}</div>}
      </div>
    </header>
  );
}

export interface AppHeaderLinkProps {
  href?: string;
  /** Router link, e.g. `<NextLink href="/subs" />`. */
  render?: ReactElement;
  /** Current page (true = aria-current="page"), or 'location' for the section in view on a one-page app. */
  current?: boolean | 'page' | 'location';
  children: ReactNode;
}

/** Link in AppHeader's nav. */
export function AppHeaderLink({ href, render, current, children }: AppHeaderLinkProps) {
  const props = { className: 'nf-app-header__link', 'aria-current': current === true ? ('page' as const) : current || undefined, children };
  return render ? cloneElement(render as ReactElement<typeof props>, props) : <a href={href} {...props} />;
}

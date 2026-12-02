'use client';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { anchorScrollSmooth, landOnAnchor, LANDING_TARGETS, motionAllowed } from '../../motion';
import { cx } from '../_shared/cx';
import { useAnchorSpy } from './useAnchorSpy';
import './AnchorNav.css';

export interface AnchorNavItem {
  /** id of the section (or heading) the link points to. */
  id: string;
  label: ReactNode;
  /** 3 = indented under the item before it (vertical only). Default: 2. */
  level?: 2 | 3;
}

export interface AnchorNavProps {
  items: readonly AnchorNavItem[];
  /** Name of the navigation (aria-label). Default: このページの目次. */
  label?: string;
  /** Visible title above the vertical list. */
  title?: ReactNode;
  /** auto = horizontal under 1024px, vertical from 1024px. Default: auto. */
  orientation?: 'auto' | 'vertical' | 'horizontal';
  /** Stick to the top while the page scrolls (offset: --nf-anchor-nav-top). Default: true. */
  sticky?: boolean;
  /** Line that decides the current section, as a fraction of the viewport height. Default: 0.25. */
  line?: number;
  /** Called when the current section changes. */
  onCurrentChange?: (id: string | undefined) => void;
  className?: string;
}

/** Wait for a smooth scroll to end before the spy takes over again (ms). Same as landOnAnchor. */
const SCROLL_LIMIT = 1500;

/** The element that is emphasized on landing: the target if it is a heading, else its first heading. */
const landingElement = (target: HTMLElement) =>
  target.matches(LANDING_TARGETS) ? target : (target.querySelector<HTMLElement>(LANDING_TARGETS) ?? target);

/**
 * In-page contents: links to the sections of the page, the current one marked (aria-current="location").
 * Moves with the anchor motion (smooth scroll, landing on the heading), focus goes to the heading.
 */
export function AnchorNav({
  items,
  label = 'このページの目次',
  title,
  orientation = 'auto',
  sticky = true,
  line,
  onCurrentChange,
  className,
}: AnchorNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const spied = useAnchorSpy(
    items.map((i) => i.id),
    { line },
  );
  // while a click scrolls, the clicked item stays current
  const [held, setHeld] = useState<string>();
  const current = held ?? spied;

  const changed = useRef(onCurrentChange);
  changed.current = onCurrentChange;
  useEffect(() => changed.current?.(current), [current]);

  // horizontal: fade an edge only while the list continues that way
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const max = list.scrollWidth - list.clientWidth;
      list.toggleAttribute('data-more-start', max > 1 && list.scrollLeft > 1);
      list.toggleAttribute('data-more-end', max > 1 && list.scrollLeft < max - 1);
    };
    update();
    list.addEventListener('scroll', update, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : undefined;
    ro?.observe(list);
    return () => {
      list.removeEventListener('scroll', update);
      ro?.disconnect();
    };
  }, [items]);

  // horizontal: keep the current item in view inside the list
  useEffect(() => {
    const list = listRef.current;
    if (!list || !current || list.scrollWidth <= list.clientWidth) return;
    const link = list.querySelector<HTMLElement>('[aria-current]');
    if (!link) return;
    const start = link.offsetLeft - list.offsetLeft;
    const end = start + link.offsetWidth;
    // in view = outside the edge fades (scroll-padding-inline = the fade band, AnchorNav.css)
    const fade = parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;
    if (start >= list.scrollLeft + fade && end <= list.scrollLeft + list.clientWidth - fade) return;
    list.scrollTo({ left: start - (list.clientWidth - link.offsetWidth) / 2, behavior: motionAllowed() ? 'smooth' : 'auto' });
  }, [current]);

  const onClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = document.getElementById(id);
    const nav = navRef.current;
    const list = listRef.current;
    if (!target || !nav || !list) return;
    e.preventDefault();

    // stop below: the sticky offset (+ the bar itself when horizontal), the root's scroll-padding-top, the target's scroll-margin-top
    const navStyle = getComputedStyle(nav);
    const horizontal = getComputedStyle(list).display === 'flex';
    const bar = navStyle.position === 'sticky' ? (parseFloat(navStyle.top) || 0) + (horizontal ? nav.offsetHeight : 0) : 0;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - Math.max(bar, padding) - margin;
    const smooth = anchorScrollSmooth(top);
    window.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
    history.replaceState(history.state, '', `#${encodeURIComponent(id)}`);

    const heading = landingElement(target);
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    landOnAnchor(heading);

    if (smooth) {
      setHeld(id);
      let limit = 0;
      const release = () => {
        clearTimeout(limit);
        window.removeEventListener('scrollend', release);
        setHeld(undefined);
      };
      window.addEventListener('scrollend', release, { once: true });
      limit = window.setTimeout(release, SCROLL_LIMIT);
    }
  };

  return (
    <nav
      ref={navRef}
      className={cx('nf-anchor-nav', className)}
      aria-label={label}
      data-orientation={orientation}
      data-sticky={sticky || undefined}
    >
      {title && <p className="nf-anchor-nav__title">{title}</p>}
      <ul ref={listRef} className="nf-anchor-nav__list">
        {items.map((item) => (
          <li key={item.id} className="nf-anchor-nav__item" data-level={item.level ?? 2}>
            <a
              className="nf-anchor-nav__link"
              href={`#${encodeURIComponent(item.id)}`}
              aria-current={item.id === current ? 'location' : undefined}
              onClick={(e) => onClick(e, item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

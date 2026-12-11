'use client';
import { useEffect, type ReactElement, type ReactNode, type RefObject } from 'react';
import type { HeaderMenu } from './Header';
import './Header.mist.css';

/*
 * Header variant="mist": no line, no ground. Only the logo and the menu button in the bar; the navigation opens in the
 * full-screen menu at every width (menu="always"), and `actions` move into the menu, before drawerActions.
 * Scrolling down, the bar withdraws into the mist; scrolling up or keyboard focus in it brings it back.
 */

interface MistParts {
  menu: HeaderMenu;
  actions?: ReactNode;
  drawerActions?: ReactNode;
  navigation?: ReactElement;
}

/** mist: the menu at every width, actions into the menu. Other variants: unchanged. Not a hook (no state). */
export function mistHeaderProps(variant: string, parts: MistParts): Omit<MistParts, 'navigation'> {
  const { menu, actions, drawerActions, navigation } = parts;
  if (variant !== 'mist') return { menu, actions, drawerActions };
  // without a navigation there is no menu: the actions stay in the bar
  if (!navigation) return { menu, actions, drawerActions };
  const moved =
    actions || drawerActions ? (
      <>
        {actions}
        {drawerActions}
      </>
    ) : undefined;
  return { menu: 'always', actions: undefined, drawerActions: moved };
}

/** Scroll distance (px) under which a change of direction is ignored. */
const JITTER = 4;

/**
 * mist: sets data-scrolled (the page has moved under the bar) and data-away (scrolled down: the bar withdraws) on the
 * header. Near the top, scrolling up, or keyboard focus (:focus-visible) inside the header: back. Always called; does
 * nothing for other variants.
 */
export function useMistHeader(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    let last = window.scrollY;
    let frame = 0;
    // keyboard focus only (:focus-visible), not the focus a closed menu returns after a click
    const keyboardFocus = () => !!el.querySelector(':focus-visible');
    // landed on an anchor (a link to #id in the page, or back / forward): the bar comes back and stays until the reader
    // scrolls again (wheel, touch, keys); the scroll of the jump itself does not send it away. data-landed: no ground
    // under the bar (it sits on the landed layer's own top space, Header.mist.css)
    let landed = false;
    const land = () => {
      landed = true;
      el.setAttribute('data-landed', '');
      el.removeAttribute('data-away');
    };
    const leave = () => {
      if (!landed) return;
      landed = false;
      last = window.scrollY;
      el.removeAttribute('data-landed');
    };
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      el.toggleAttribute('data-scrolled', y > 0);
      if (landed) last = y;
      else if (y <= el.offsetHeight || keyboardFocus()) el.removeAttribute('data-away');
      else if (Math.abs(y - last) > JITTER) el.toggleAttribute('data-away', y > last);
      else return;
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onFocus = () => keyboardFocus() && el.removeAttribute('data-away');
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self')) return;
      const url = new URL(a.href, window.location.href);
      const here = window.location;
      if (url.hash && url.origin === here.origin && url.pathname === here.pathname && url.search === here.search) land();
    };
    const userInput = ['wheel', 'touchmove', 'keydown'] as const;
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', land);
    document.addEventListener('click', onClick);
    userInput.forEach((t) => window.addEventListener(t, leave, { passive: true }));
    el.addEventListener('focusin', onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', land);
      document.removeEventListener('click', onClick);
      userInput.forEach((t) => window.removeEventListener(t, leave));
      el.removeEventListener('focusin', onFocus);
      el.removeAttribute('data-away');
      el.removeAttribute('data-scrolled');
      el.removeAttribute('data-landed');
    };
  }, [ref, active]);
}

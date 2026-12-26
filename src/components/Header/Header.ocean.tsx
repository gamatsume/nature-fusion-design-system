'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { cx } from '../_shared/cx';
import { useAnchorFocus } from '../_shared/useAnchorFocus';
import { useOverflowTitle } from '../_shared/useOverflowTitle';
import { usePortalScope } from '../_shared/usePortalScope';
import { CloseIcon, MenuIcon } from '../../icons';
import { NavigationPlacementContext } from '../Navigation';
import type { HeaderProps } from './Header';
import '../_shared/shared.css';
import './Header.css';
import './Header.ocean.css';
import { closeUnlessSetting } from './settingControls';

/** Scrolled less than this (px) between two frames: the bar keeps its state. */
const SCROLL_SLACK = 4;

/**
 * Header of the Ocean Theme (variant="ocean"): the water's surface over the page.
 * No surface, no line: a scrim fading downward. Lower than the standard bar. Logo and the menu button only;
 * the navigation is always in the full-screen menu. Hides while scrolling down (diving), comes back on the way up
 * (surfacing), on focus inside it, and while the menu is open. Ignores menu, material and actions. `surface` other than default removes the scrim and the ground below the first screen (Header.css).
 */
export function HeaderOcean({
  surface = 'default',
  logo,
  navigation,
  menuButton = 'label',
  menuButtonVariant = 'outlined',
  drawerActions,
  skipTo,
  skipLabel = '本文へスキップ',
  menuLabel = 'メニュー',
  closeLabel = '閉じる',
  className,
  menuClassName,
}: HeaderProps) {
  const iconOnly = menuButton === 'icon';
  const look = menuButtonVariant === 'outlined' ? undefined : menuButtonVariant;
  const iconSize = iconOnly && look ? 24 : 20;
  const menuButtonProps = { 'data-look': look, ...(iconOnly ? { 'data-icon': '', 'aria-label': menuLabel } : {}) };
  const closeButtonProps = { 'data-look': look, ...(iconOnly ? { 'data-icon': '', 'aria-label': closeLabel } : {}) };
  const [open, setOpen] = useState(false);
  const { anchor, read, portalProps } = usePortalScope(open);
  // a link to a place in this page: the focus goes there. Otherwise back to the menu button (Header.tsx)
  const anchorFocus = useAnchorFocus();
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [logoEl, setLogoEl] = useState<HTMLDivElement | null>(null);
  useOverflowTitle(logoEl, (el) => el.firstElementChild, [logo]);

  // the close button opens on the menu button's spot, when that spot is on screen (Header.tsx, menu="always")
  // (and as wide, so both right edges meet too)
  const [spot, setSpot] = useState<{ top: number; left: number; width: number } | null>(null);
  const measure = () => {
    const r = triggerRef.current?.getBoundingClientRect();
    const inView = !!r && r.width > 0 && r.top >= 0 && r.left >= 0 && r.bottom <= window.innerHeight && r.right <= document.documentElement.clientWidth;
    setSpot(inView ? { top: r.top, left: r.left, width: r.width } : null);
  };
  const onOpenChange = (next: boolean) => {
    if (next) {
      read();
      window.scrollTo({ top: window.scrollY, left: window.scrollX, behavior: 'instant' });
      measure();
    }
    setOpen(next);
  };
  useEffect(() => {
    if (!open) return;
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [open]);

  // diving (scrolling down past the bar) hides it; surfacing (scrolling up) or the top of the page shows it
  const [hidden, setHidden] = useState(false);
  // below the first screen: the bar gets a ground of its own
  const [under, setUnder] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = headerRef.current?.offsetHeight ?? 0;
      setUnder(y > window.innerHeight - height);
      if (y <= height) {
        setHidden(false);
        last = y;
        return;
      }
      if (Math.abs(y - last) < SCROLL_SLACK) return;
      setHidden(y > last);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const placement = { placement: 'drawer' as const, onNavigate: () => setOpen(false) };
  return (
    <header ref={headerRef} className={cx('nf-header', 'nf-header-ocean', className)} data-menu="always" data-hidden={(hidden && !open) || undefined} data-surface={surface === 'default' ? undefined : surface} data-under={under || undefined}>
      {skipTo && (
        <a className="nf-header__skip" href={skipTo}>
          {skipLabel}
        </a>
      )}
      <div className="nf-container nf-header-ocean__inner">
        <div ref={setLogoEl} className="nf-header__logo">{logo}</div>
        {navigation && (
          <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger ref={triggerRef} className="nf-header__menu-button" {...menuButtonProps}>
              <MenuIcon size={iconSize} />
              {!iconOnly && <span className="nf-header__menu-label">{menuLabel}</span>}
            </Dialog.Trigger>
            {anchor}
            <Dialog.Portal {...portalProps}>
              <Dialog.Popup className={cx('nf-header__menu', menuClassName)} data-variant="ocean" finalFocus={() => !anchorFocus.take()} onClickCapture={anchorFocus.onClickCapture}>
                <div className="nf-container nf-header__menu-head">
                  <Dialog.Title className="nf-header__menu-title">{menuLabel}</Dialog.Title>
                  <Dialog.Close
                    className="nf-header__menu-button"
                    {...closeButtonProps}
                    data-spot={spot ? '' : undefined}
                    style={spot ? ({ '--_spot-top': `${spot.top}px`, '--_spot-left': `${spot.left}px`, '--_spot-width': `${spot.width}px` } as CSSProperties) : undefined}
                  >
                    <CloseIcon size={iconSize} />
                    {!iconOnly && <span className="nf-header__menu-label">{closeLabel}</span>}
                  </Dialog.Close>
                </div>
                <div className="nf-container nf-header__menu-body">
                  <NavigationPlacementContext.Provider value={placement}>{navigation}</NavigationPlacementContext.Provider>
                  {drawerActions && (
                    <div className="nf-header__menu-actions" onClick={closeUnlessSetting(() => setOpen(false))}>
                      {drawerActions}
                    </div>
                  )}
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        )}
      </div>
    </header>
  );
}

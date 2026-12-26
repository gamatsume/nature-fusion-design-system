'use client';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { breakpoints } from '../../tokens';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import { useAnchorFocus } from '../_shared/useAnchorFocus';
import { useOverflowTitle } from '../_shared/useOverflowTitle';
import { usePortalScope } from '../_shared/usePortalScope';
import { CloseIcon, MenuIcon } from '../../icons';
import { NavigationPlacementContext, type NavigationProps } from '../Navigation';
import '../_shared/shared.css';
import './Header.css';
import { HeaderMoss } from './Header.moss';
import { HeaderOcean } from './Header.ocean';
import { mistHeaderProps, useMistHeader } from './Header.mist';
import { closeUnlessSetting } from './settingControls';

/** standard = surface bar. ocean = the water's surface: no surface, lower, over the page, hides while diving (Header.ocean.tsx). moss = one low row (logo, navigation, actions; no drawer or menu; Header.moss.tsx). mist = the logo and the menu button only, no line or ground; moves up on scrolling down (Header.mist.ts). */
export type HeaderVariant = 'standard' | 'ocean' | 'moss' | 'mist';

/** responsive = navigation in the bar from pc (in the drawer when logo + navigation + actions do not fit one line), in a drawer below pc. always = menu button at every width, full-screen menu. both = as responsive, plus the menu button at every width: from pc too, beside the navigation, it opens the same drawer. */
export type HeaderMenu = 'responsive' | 'always' | 'both';

/** The menu button's icon. lines = the three lines (MenuIcon). horizon = two long thin lines, the lower one shorter; on hover / focus they trade lengths. Its close button is a thin cross of the same line. */
export type HeaderMenuIcon = 'lines' | 'horizon';

/** label = icon + menuLabel. icon = the icon only (48 × 48px, corners from shape.menu-button, named by menuLabel / closeLabel). */
export type HeaderMenuButton = 'label' | 'icon';

/** outlined = a line around it. plain = no line or fill; only the state layer on hover / press. tonal = a light fill of the text color. */
export type HeaderMenuButtonVariant = 'outlined' | 'plain' | 'tonal';

/** default = the variant's own ground. transparent = no ground, blur, edge line or shadow. veil = transparent, plus (scrolling down) a ground of the surface color laid from the top, fading to transparent below the bar. */
export type HeaderSurface = 'default' | 'transparent' | 'veil';

declare module '../../themes/defineTheme' {
  interface ThemeComponentVariants {
    Header: HeaderVariant;
  }
}

export interface HeaderProps {
  /** Default: the theme's default (standard). */
  variant?: HeaderVariant;
  /** standard: the bar in the material (translucent, blurred, lit edge). ocean: ignored. Ignored when `surface` is not default. Default: false. */
  material?: boolean;
  /** The bar's ground. standard and ocean only (moss, mist: ignored). veil needs scroll-linked animation (`animation-timeline`); elsewhere it stays transparent. Default: default. */
  surface?: HeaderSurface;
  /** Site logo / name, usually a link to the top page. */
  logo: ReactNode;
  /** `<Navigation items={…} />`. responsive: in the bar from pc, in the drawer below pc or when the bar has no room for it. always: in the full-screen menu. */
  navigation?: ReactElement<NavigationProps>;
  /** Where the navigation goes. Default: responsive. ocean: ignored (always the full-screen menu). */
  menu?: HeaderMenu;
  /** The menu button's icon (and the close button's). Default: lines. ocean, moss: ignored. */
  menuIcon?: HeaderMenuIcon;
  /** Menu and close buttons: icon + label, or the icon only. Default: label. */
  menuButton?: HeaderMenuButton;
  /** Line and fill of the menu and close buttons. plain + icon: the icon lines up with the content edge. Default: outlined. */
  menuButtonVariant?: HeaderMenuButtonVariant;
  /** Extra controls at the end of the bar (search, language). ocean: not shown (put them in drawerActions). */
  actions?: ReactNode;
  /** Controls at the end of the drawer / full-screen menu, e.g. a CTA button. Activating one closes the menu; a setting (Switch, checkbox, radio, select) keeps it open. */
  drawerActions?: ReactNode;
  /** Skip link target: "#" and the id of the main content, e.g. "#main". Without "#" ("main") the link opens another page. */
  skipTo?: string;
  skipLabel?: string;
  menuLabel?: string;
  /** Label of the close button (drawer and full-screen menu). Default: 閉じる. */
  closeLabel?: string;
  className?: string;
  /** Class on the drawer / full-screen menu. It opens in a portal outside the header, so the header's className does not reach it. */
  menuClassName?: string;
}

const PC_QUERY = `(min-width: ${breakpoints.pc})`;
const useIsoLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** Site header: logo + navigation. The navigation moves into a drawer below pc or when it does not fit the bar, or into a full-screen menu (menu="always"). ocean: Header.ocean.tsx. moss: Header.moss.tsx. */
export function Header(props: HeaderProps) {
  const resolved = useThemeVariant('Header', props.variant, 'standard');
  if (resolved === 'moss') return <HeaderMoss {...props} />;
  if (resolved === 'ocean') return <HeaderOcean {...props} />;
  return <HeaderStandard {...props} />;
}

function HeaderStandard({
  variant,
  material,
  surface = 'default',
  logo,
  navigation,
  menu = 'responsive',
  menuButton = 'label',
  menuButtonVariant = 'outlined',
  menuIcon = 'lines',
  actions,
  drawerActions,
  skipTo,
  skipLabel = '本文へスキップ',
  menuLabel = 'メニュー',
  closeLabel = '閉じる',
  className,
  menuClassName,
}: HeaderProps) {
  const resolved = useThemeVariant('Header', variant, 'standard');
  const groundless = resolved === 'standard' && surface !== 'default';
  ({ menu, actions, drawerActions } = mistHeaderProps(resolved, { menu, actions, drawerActions, navigation }));
  const always = menu === 'always';
  // both: the bar keeps the navigation from pc, and the menu button stays at every width (the drawer, as below pc)
  const both = menu === 'both';
  const horizon = menuIcon === 'horizon';
  const iconOnly = menuButton === 'icon';
  // icon only: the label becomes the accessible name
  const look = menuButtonVariant === 'outlined' ? undefined : menuButtonVariant;
  // no line around an icon-only button: drawn on the 24 grid, shown at size.icon-l (Header.css)
  const iconSize = iconOnly && look ? 24 : 20;
  const glyph = horizon ? 'horizon' : undefined;
  const menuButtonProps = { 'data-look': look, 'data-glyph': glyph, ...(iconOnly ? { 'data-icon': '', 'aria-label': menuLabel } : {}) };
  const closeButtonProps = { 'data-look': look, 'data-glyph': glyph, ...(iconOnly ? { 'data-icon': '', 'aria-label': closeLabel } : {}) };
  const [open, setOpen] = useState(false);
  // the portal leaves a scoped theme (<NatureTheme scope="element">): carry its theme / mode over
  const { anchor, read, portalProps } = usePortalScope(open);

  // always: the close button opens on the menu button's spot (in a preview frame or at the screen edge)
  const triggerRef = useRef<HTMLButtonElement>(null);
  // a logo cut by the ellipsis: the full text in title
  const [logoEl, setLogoEl] = useState<HTMLDivElement | null>(null);
  useOverflowTitle(logoEl, (el) => el.firstElementChild, [logo]);
  const [spot, setSpot] = useState<{ top: number; left: number } | null>(null);
  // Only a spot inside the viewport: a spot outside it (the button scrolled away) would make the menu taller than the
  // screen, and focusing the close button would scroll the links out of view. Otherwise the close button stays in the head row.
  const measure = () => {
    const r = triggerRef.current?.getBoundingClientRect();
    const inView = !!r && r.width > 0 && r.top >= 0 && r.left >= 0 && r.bottom <= window.innerHeight && r.right <= document.documentElement.clientWidth;
    setSpot(inView ? { top: r.top, left: r.left } : null);
  };

  const onOpenChange = (next: boolean) => {
    if (next) {
      read();
      if (always) {
        // stop a smooth scroll in progress (the spot is measured on a still page)
        window.scrollTo({ top: window.scrollY, left: window.scrollX, behavior: 'instant' });
        measure();
      }
    }
    setOpen(next);
  };

  useEffect(() => {
    if (!open || !always) return;
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [open, always]);

  // responsive, pc: the navigation folds into the menu when logo + navigation + actions (each at its full width) do not fit
  // the bar. Measured, not a fixed width: the room depends on the labels and the Theme's spacing. A bar that fits is unchanged.
  const headerRef = useRef<HTMLElement>(null);
  useMistHeader(headerRef, resolved === 'mist');
  const innerRef = useRef<HTMLDivElement>(null);
  const [folded, setFolded] = useState(false);
  const foldedRef = useRef(false);
  foldedRef.current = folded;
  // closed because the bar took the navigation back: focus its current link (or the first one)
  const backToBarRef = useRef(false);
  // a link to a place in this page: the focus goes there. Otherwise back to the menu button
  const anchorFocus = useAnchorFocus();
  const finalFocus = () => {
    if (!backToBarRef.current) return !anchorFocus.take();
    backToBarRef.current = false;
    const nav = headerRef.current?.querySelector<HTMLElement>('.nf-header__nav');
    return nav?.querySelector<HTMLElement>('[aria-current]') ?? nav?.querySelector<HTMLElement>('a[href], button') ?? true;
  };
  useIsoLayoutEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    if (always || !navigation || !header || !inner) return;
    const mq = window.matchMedia(PC_QUERY);
    const check = () => {
      if (!mq.matches) return setFolded(false);
      const room = inner.getBoundingClientRect().width;
      // every part at its max-content width (CSS: [data-measure]); synchronous, never painted
      inner.setAttribute('data-measure', '');
      const need = inner.getBoundingClientRect().width;
      inner.removeAttribute('data-measure');
      setFolded(need > room + 0.5);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(header);
    mq.addEventListener('change', check);
    document.fonts?.ready.then(check);
    return () => {
      ro.disconnect();
      mq.removeEventListener('change', check);
    };
  }, [always, navigation, logo, actions]);

  // responsive: the drawer only exists below pc (or in a folded bar), so close it when the bar takes the navigation back.
  // both: the drawer exists at every width, so it stays open
  useEffect(() => {
    if (!open || always || both) return;
    const mq = window.matchMedia(PC_QUERY);
    const close = () => {
      if (!mq.matches || foldedRef.current) return;
      // the menu button is gone with the drawer: focus goes to the bar's navigation (finalFocus below), not to the body
      backToBarRef.current = true;
      setOpen(false);
    };
    close();
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, [open, always, both, folded]);

  const placement = { placement: 'drawer' as const, onNavigate: () => setOpen(false) };
  // click (mouse, touch, Enter / Space on a button) on an action closes the menu
  const menuActions = drawerActions && (
    <div className={always ? 'nf-header__menu-actions' : 'nf-header__drawer-actions'} onClick={closeUnlessSetting(() => setOpen(false))}>
      {drawerActions}
    </div>
  );

  return (
    <header
      ref={headerRef}
      className={cx('nf-header', className)}
      data-variant={resolved}
      data-material={(material && !groundless) || undefined}
      data-surface={groundless ? surface : undefined}
      data-menu={always ? 'always' : both ? 'both' : undefined}
      data-folded={folded || undefined}
    >
      {skipTo && (
        <a className="nf-header__skip" href={skipTo}>
          {skipLabel}
        </a>
      )}
      <div ref={innerRef} className="nf-container nf-header__inner">
        <div ref={setLogoEl} className="nf-header__logo">{logo}</div>
        {navigation && !always && (
          <NavigationPlacementContext.Provider value={{ placement: 'bar' }}>
            <div className="nf-header__nav">{navigation}</div>
          </NavigationPlacementContext.Provider>
        )}
        {actions && <div className="nf-header__actions">{actions}</div>}
        {navigation && (
          <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger ref={triggerRef} className="nf-header__menu-button" {...menuButtonProps}>
              {horizon ? <HorizonGlyph /> : <MenuIcon size={iconSize} />}
              {!iconOnly && <span className="nf-header__menu-label">{menuLabel}</span>}
            </Dialog.Trigger>
            {anchor}
            <Dialog.Portal {...portalProps}>
              {always ? (
                <Dialog.Popup className={cx('nf-header__menu', menuClassName)} data-variant={resolved} finalFocus={finalFocus} onClickCapture={anchorFocus.onClickCapture}>
                  <div className="nf-container nf-header__menu-head">
                    <Dialog.Title className="nf-header__menu-title">{menuLabel}</Dialog.Title>
                    <Dialog.Close
                      className="nf-header__menu-button"
                      {...closeButtonProps}
                      data-spot={spot ? '' : undefined}
                      style={spot ? ({ '--_spot-top': `${spot.top}px`, '--_spot-left': `${spot.left}px` } as CSSProperties) : undefined}
                    >
                      {horizon ? <HorizonGlyph close /> : <CloseIcon size={iconSize} />}
                      {!iconOnly && <span className="nf-header__menu-label">{closeLabel}</span>}
                    </Dialog.Close>
                  </div>
                  <div className="nf-container nf-header__menu-body">
                    <NavigationPlacementContext.Provider value={placement}>{navigation}</NavigationPlacementContext.Provider>
                    {menuActions}
                  </div>
                </Dialog.Popup>
              ) : (
                <>
                  <Dialog.Backdrop className="nf-header__backdrop" />
                  <Dialog.Popup className={cx('nf-header__drawer', menuClassName)} data-variant={resolved} finalFocus={finalFocus} onClickCapture={anchorFocus.onClickCapture}>
                    <div className="nf-header__drawer-head">
                      <Dialog.Title className="nf-header__drawer-title">{menuLabel}</Dialog.Title>
                      <Dialog.Close className="nf-header__close" {...closeButtonProps}>
                        {horizon ? <HorizonGlyph close /> : <CloseIcon size={iconSize} />}
                        {!iconOnly && <span className="nf-header__menu-label">{closeLabel}</span>}
                      </Dialog.Close>
                    </div>
                    <NavigationPlacementContext.Provider value={placement}>{navigation}</NavigationPlacementContext.Provider>
                    {menuActions}
                  </Dialog.Popup>
                </>
              )}
            </Dialog.Portal>
          </Dialog.Root>
        )}
      </div>
    </header>
  );
}

/** menuIcon="horizon": two long thin lines (Header.css). close = a thin cross of the same line */
function HorizonGlyph({ close }: { close?: boolean }) {
  return (
    <span className="nf-header__horizon" data-close={close ? '' : undefined} aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

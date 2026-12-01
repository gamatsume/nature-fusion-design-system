import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { breakpoints } from '../../tokens';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import { CloseIcon, MenuIcon } from '../../icons';
import { NavigationPlacementContext, type NavigationProps } from '../Navigation';
import '../_shared/shared.css';
import './Header.css';

/** standard = surface bar. ocean = translucent bar overlapping the Hero below it. */
export type HeaderVariant = 'standard' | 'ocean';

declare module '../../themes/defineTheme' {
  interface ThemeComponentVariants {
    Header: HeaderVariant;
  }
}

export interface HeaderProps {
  /** Default: the theme's default (standard). */
  variant?: HeaderVariant;
  /** standard: the bar in the material (translucent, blurred, lit edge). ocean: always. Default: false. */
  material?: boolean;
  /** Site logo / name, usually a link to the top page. */
  logo: ReactNode;
  /** `<Navigation items={…} />`. pc: in the bar. SP / tablet: in the drawer. */
  navigation?: ReactElement<NavigationProps>;
  /** Extra controls at the end of the bar (search, language). */
  actions?: ReactNode;
  /** Controls at the end of the drawer (below pc), e.g. a CTA button. Activating one closes the drawer. */
  drawerActions?: ReactNode;
  /** Skip link target, e.g. "#main". */
  skipTo?: string;
  skipLabel?: string;
  menuLabel?: string;
  className?: string;
}

const PC_QUERY = `(min-width: ${breakpoints.pc})`;

/** Site header: logo + navigation. Below pc the navigation moves into a drawer (Dialog). */
export function Header({
  variant,
  material,
  logo,
  navigation,
  actions,
  drawerActions,
  skipTo,
  skipLabel = '本文へスキップ',
  menuLabel = 'メニュー',
  className,
}: HeaderProps) {
  const resolved = useThemeVariant('Header', variant, 'standard');
  const [open, setOpen] = useState(false);

  // The drawer only exists below pc: close it when the viewport grows.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia(PC_QUERY);
    const close = () => mq.matches && setOpen(false);
    close();
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, [open]);

  return (
    <header className={cx('nf-header', className)} data-variant={resolved} data-material={material || undefined}>
      {skipTo && (
        <a className="nf-header__skip" href={skipTo}>
          {skipLabel}
        </a>
      )}
      <div className="nf-container nf-header__inner">
        <div className="nf-header__logo">{logo}</div>
        {navigation && (
          <NavigationPlacementContext.Provider value={{ placement: 'bar' }}>
            <div className="nf-header__nav">{navigation}</div>
          </NavigationPlacementContext.Provider>
        )}
        {actions && <div className="nf-header__actions">{actions}</div>}
        {navigation && (
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="nf-header__menu-button">
              <MenuIcon size={20} />
              <span>{menuLabel}</span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="nf-header__backdrop" />
              <Dialog.Popup className="nf-header__drawer" data-variant={resolved}>
                <div className="nf-header__drawer-head">
                  <Dialog.Title className="nf-header__drawer-title">{menuLabel}</Dialog.Title>
                  <Dialog.Close className="nf-header__close" aria-label="閉じる">
                    <CloseIcon size={20} />
                  </Dialog.Close>
                </div>
                <NavigationPlacementContext.Provider value={{ placement: 'drawer', onNavigate: () => setOpen(false) }}>
                  {navigation}
                </NavigationPlacementContext.Provider>
                {drawerActions && (
                  // click (mouse, touch, Enter / Space on a button) on an action closes the drawer
                  <div className="nf-header__drawer-actions" onClick={() => setOpen(false)}>
                    {drawerActions}
                  </div>
                )}
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        )}
      </div>
    </header>
  );
}

'use client';
import { cx } from '../_shared/cx';
import { NavigationPlacementContext } from '../Navigation';
import type { HeaderProps } from './Header';
import './Header.moss.css';

/**
 * Header, variant="moss" (the Moss default): one low row of logo, navigation and actions.
 * Height = --nf-size-control-m + --nf-space-component-s above and below (44px in Moss). The navigation stays in the
 * row and scrolls sideways when it does not fit; there is no drawer and no full-screen menu, so `menu`, `menuButton`,
 * `menuButtonVariant`, `drawerActions`, `menuLabel`, `closeLabel` and `menuClassName` are not used. `material` is.
 * Built for Moss; its look in other Themes is not guaranteed.
 */
export function HeaderMoss({ material, logo, navigation, actions, skipTo, skipLabel = '本文へスキップ', className }: HeaderProps) {
  return (
    <header className={cx('nf-header-moss', className)} data-variant="moss" data-material={material || undefined}>
      {skipTo && (
        <a className="nf-header-moss__skip" href={skipTo}>
          {skipLabel}
        </a>
      )}
      <div className="nf-header-moss__inner">
        <div className="nf-header-moss__logo">{logo}</div>
        {navigation && (
          <NavigationPlacementContext.Provider value={{ placement: 'bar' }}>
            <div className="nf-header-moss__nav">{navigation}</div>
          </NavigationPlacementContext.Provider>
        )}
        {actions && <div className="nf-header-moss__actions">{actions}</div>}
      </div>
    </header>
  );
}

import { createContext, useContext, type ReactElement, type ReactNode } from 'react';
import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { cx } from '../_shared/cx';
import './Navigation.css';

export interface NavigationItem {
  label: ReactNode;
  href: string;
  /** Current page (true = aria-current="page"), or "location" = the section in view on a one-page site. */
  current?: boolean | 'location';
  /** Router link, e.g. `<RouterLink to="/about" />`. */
  render?: ReactElement;
}

export interface NavigationProps {
  items: NavigationItem[];
  /** Accessible name of the <nav>. Default: メイン. */
  'aria-label'?: string;
  className?: string;
}

/** Where a Navigation is placed (set by Header). */
export const NavigationPlacementContext = createContext<{ placement: 'bar' | 'drawer'; onNavigate?: () => void }>({
  placement: 'bar',
});

/** List of page links. Horizontal in a header bar, vertical in the drawer. */
export function Navigation({ items, className, 'aria-label': label = 'メイン' }: NavigationProps) {
  const { placement, onNavigate } = useContext(NavigationPlacementContext);
  return (
    <NavigationMenu.Root
      className={cx('nf-navigation', className)}
      data-placement={placement}
      orientation={placement === 'drawer' ? 'vertical' : 'horizontal'}
      aria-label={label}
    >
      <NavigationMenu.List className="nf-navigation__list">
        {items.map((item) => (
          <NavigationMenu.Item key={item.href} className="nf-navigation__item">
            <NavigationMenu.Link
              className="nf-navigation__link"
              href={item.href}
              render={item.render}
              active={item.current === true}
              // an explicit undefined would override Base UI's aria-current="page" for `active`
              aria-current={item.current === 'location' ? 'location' : item.current ? 'page' : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

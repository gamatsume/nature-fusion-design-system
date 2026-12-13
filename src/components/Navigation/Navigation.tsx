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
  /** Child pages (one level). Drawer / full-screen menu: an indented list under this item. Bar: not shown (this item only). A current child marks this item too (aria-current="true"). */
  items?: NavigationItem[];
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

/** aria-current of a link: its own page / section, else "true" when one of its children is current. */
function ariaCurrent(item: NavigationItem): 'page' | 'location' | 'true' | undefined {
  if (item.current === 'location') return 'location';
  if (item.current) return 'page';
  return item.items?.some((child) => child.current) ? 'true' : undefined;
}

function NavLink({ item, onNavigate }: { item: NavigationItem; onNavigate?: () => void }) {
  return (
    <NavigationMenu.Link
      className="nf-navigation__link"
      href={item.href}
      render={item.render}
      active={item.current === true}
      // an explicit undefined would override Base UI's aria-current="page" for `active`
      aria-current={ariaCurrent(item)}
      onClick={onNavigate}
    >
      {item.label}
    </NavigationMenu.Link>
  );
}

/** List of page links. Horizontal in a header bar, vertical in the drawer. Child items: an indented list in the drawer, not shown in the bar. */
export function Navigation({ items, className, 'aria-label': label = 'メイン' }: NavigationProps) {
  const { placement, onNavigate } = useContext(NavigationPlacementContext);
  const drawer = placement === 'drawer';
  return (
    <NavigationMenu.Root
      className={cx('nf-navigation', className)}
      data-placement={placement}
      orientation={drawer ? 'vertical' : 'horizontal'}
      aria-label={label}
    >
      <NavigationMenu.List className="nf-navigation__list">
        {items.map((item) => (
          <NavigationMenu.Item key={item.href} className="nf-navigation__item">
            <NavLink item={item} onNavigate={onNavigate} />
            {/* a plain list: its links still join the menu's arrow-key order (DOM order) */}
            {drawer && !!item.items?.length && (
              <ul className="nf-navigation__sublist">
                {item.items.map((child) => (
                  <li key={child.href} className="nf-navigation__subitem">
                    <NavLink item={child} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            )}
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

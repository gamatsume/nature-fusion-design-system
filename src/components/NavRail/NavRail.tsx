import { cloneElement, type ReactElement, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import './NavRail.css';

/* NavRail — Moss only: the app's navigation as a vertical rail (1280px and up), a narrow rail with the label under
   the icon (768–1279px) or a bar along the bottom of the screen (below 768px). Its look in other Themes is not guaranteed. */

export interface NavRailItem {
  label: ReactNode;
  href: string;
  /** Icon before the label (above it below 1280px). Not read aloud. */
  icon?: ReactNode;
  /** Count after the label (from 1280px; below 1280px at the top right of the icon), e.g. 3. Shown as is; read as badgeLabel when given. */
  badge?: ReactNode;
  /** Words read for the badge, e.g. "未読3件". Default: the badge itself. */
  badgeLabel?: string;
  /** Current page (true = aria-current="page"), or "location" = the section in view on a one-page app. */
  current?: boolean | 'page' | 'location';
  /** Router link, e.g. `<RouterLink to="/subs" />`. */
  render?: ReactElement;
}

export interface NavRailProps {
  /** Up to 5 below 768px (the bottom bar shares the width between them). */
  items: NavRailItem[];
  /** Accessible name of the <nav>. Default: メイン. */
  'aria-label'?: string;
  className?: string;
}

/** Moss only. Vertical rail from 768px, a bar along the bottom below it. Place it in AppShell's `nav`. */
export function NavRail({ items, className, 'aria-label': label = 'メイン' }: NavRailProps) {
  return (
    <nav className={cx('nf-nav-rail', className)} aria-label={label}>
      <ul className="nf-nav-rail__list">
        {items.map((item) => {
          const current = item.current === true ? 'page' : item.current || undefined;
          const children = (
            <>
              {item.icon && (
                <span className="nf-nav-rail__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className="nf-nav-rail__label">{item.label}</span>
              {item.badge != null && item.badge !== false && (
                <span className="nf-nav-rail__badge" aria-hidden={item.badgeLabel ? true : undefined}>
                  {item.badge}
                </span>
              )}
              {item.badgeLabel && <span className="nf-visually-hidden">{`（${item.badgeLabel}）`}</span>}
            </>
          );
          const props = { className: 'nf-nav-rail__link', 'aria-current': current, children };
          return (
            <li key={item.href} className="nf-nav-rail__item">
              {item.render ? cloneElement(item.render as ReactElement<typeof props>, props) : <a href={item.href} {...props} />}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

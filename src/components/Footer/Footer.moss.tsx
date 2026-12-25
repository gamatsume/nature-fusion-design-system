import { cloneElement, useId, type ReactElement, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import type { FooterLink, FooterProps } from './Footer';
import '../_shared/shared.css';
import '../_shared/focus.css';
import './Footer.moss.css';

const MossAnchor = ({ link }: { link: FooterLink }) => {
  const { render, label, href } = link;
  if (render) {
    const el = render as ReactElement<{ className?: string; children?: ReactNode }>;
    return cloneElement(el, { className: cx('nf-footer-moss__link', el.props.className), children: label });
  }
  return (
    <a className="nf-footer-moss__link" href={href}>
      {label}
    </a>
  );
};

/**
 * Footer, variant="moss" (the Moss default): one thin status row of logo, links and copyright (it wraps when it does
 * not fit). Group titles are not shown; each group's list is named by its title for screen readers.
 * `description`, `compactLayout`, `density`, `wordmark` and `ambient` are not used.
 * Built for Moss; its look in other Themes is not guaranteed.
 */
export function FooterMoss({ logo, groups, navigationLabel = 'フッター', copyright, className }: FooterProps) {
  const id = useId();
  return (
    <footer className={cx('nf-footer-moss', className)} data-variant="moss">
      <div className="nf-footer-moss__inner">
        {logo && <div className="nf-footer-moss__logo">{logo}</div>}
        {groups && groups.length > 0 && (
          <nav className="nf-footer-moss__nav" aria-label={navigationLabel}>
            {groups.map((g, i) => (
              <div key={i} className="nf-footer-moss__group">
                <span id={`${id}-${i}`} className="nf-visually-hidden">
                  {g.title}
                </span>
                <ul className="nf-footer-moss__links" aria-labelledby={`${id}-${i}`}>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <MossAnchor link={l} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
        {copyright && <p className="nf-footer-moss__copyright">{copyright}</p>}
      </div>
    </footer>
  );
}

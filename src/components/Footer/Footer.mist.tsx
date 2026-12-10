import { cloneElement, type ReactElement, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import type { FooterGroup, FooterLink } from './Footer';
import './Footer.mist.css';

/*
 * Footer variant="mist": one row on a ground one gray step down — the name, up to three links, the copyright.
 * No group titles, no columns, no lines. Below 768px the three stack.
 */

export interface FooterMistProps {
  logo?: ReactNode;
  /** The links of every group, in order, without the group titles. Up to three. */
  groups?: FooterGroup[];
  navigationLabel: string;
  copyright?: ReactNode;
  className?: string;
}

/** Links shown in the row. */
export const FOOTER_MIST_MAX_LINKS = 3;

const Anchor = ({ link }: { link: FooterLink }) => {
  const { render, label, href } = link;
  if (render) {
    const el = render as ReactElement<{ className?: string; children?: ReactNode }>;
    return cloneElement(el, { className: cx('nf-footer__link', el.props.className), children: label });
  }
  return (
    <a className="nf-footer__link" href={href}>
      {label}
    </a>
  );
};

export function FooterMist({ logo, groups, navigationLabel, copyright, className }: FooterMistProps) {
  const links = (groups ?? []).flatMap((g) => g.links).slice(0, FOOTER_MIST_MAX_LINKS);
  return (
    <footer className={cx('nf-footer', className)} data-variant="mist">
      <div className="nf-container nf-footer__row">
        {logo && <div className="nf-footer__logo">{logo}</div>}
        {links.length > 0 && (
          <nav className="nf-footer__row-nav" aria-label={navigationLabel}>
            <ul className="nf-footer__row-links">
              {links.map((l) => (
                <li key={l.href}>
                  <Anchor link={l} />
                </li>
              ))}
            </ul>
          </nav>
        )}
        {copyright && <p className="nf-footer__row-copyright">{copyright}</p>}
      </div>
    </footer>
  );
}

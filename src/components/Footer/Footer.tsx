import { cloneElement, type ReactElement, type ReactNode } from 'react';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import './Footer.css';

/** standard = container surface. ocean = deep seabed with a wave edge. */
export type FooterVariant = 'standard' | 'ocean';

declare module '../../themes/defineTheme' {
  interface ThemeComponentVariants {
    Footer: FooterVariant;
  }
}

export interface FooterLink {
  label: ReactNode;
  href: string;
  /** Router link, e.g. `<RouterLink to="/privacy" />`. */
  render?: ReactElement;
}

export interface FooterGroup {
  title: ReactNode;
  links: FooterLink[];
}

export interface FooterProps {
  /** Default: the theme's default (standard). */
  variant?: FooterVariant;
  logo?: ReactNode;
  /** Short text under the logo. */
  description?: ReactNode;
  /** Link groups. Rendered in a <nav>. */
  groups?: FooterGroup[];
  /** Accessible name of the link <nav>. Default: フッター. */
  navigationLabel?: string;
  /** e.g. "© 2026 Example". */
  copyright?: ReactNode;
  className?: string;
}

const FooterAnchor = ({ link }: { link: FooterLink }) => {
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

/** Site footer: logo, link groups, copyright. */
export function Footer({ variant, logo, description, groups, navigationLabel = 'フッター', copyright, className }: FooterProps) {
  const resolved = useThemeVariant('Footer', variant, 'standard');
  return (
    <footer className={cx('nf-footer', className)} data-variant={resolved}>
      {resolved === 'ocean' && (
        <svg className="nf-footer__wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 24C180 4 360 4 540 22S900 44 1080 26 1350 6 1440 18" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      <div className="nf-container nf-footer__inner">
        {(logo || description) && (
          <div className="nf-footer__brand">
            {logo && <div className="nf-footer__logo">{logo}</div>}
            {description && <p className="nf-footer__description">{description}</p>}
          </div>
        )}
        {groups && groups.length > 0 && (
          <nav className="nf-footer__nav" aria-label={navigationLabel}>
            {groups.map((g, i) => (
              <div key={i} className="nf-footer__group">
                <p className="nf-footer__group-title">{g.title}</p>
                <ul className="nf-footer__links">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <FooterAnchor link={l} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
        {copyright && <p className="nf-footer__copyright">{copyright}</p>}
      </div>
    </footer>
  );
}

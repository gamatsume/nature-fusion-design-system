import { cloneElement, useLayoutEffect, useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import '../_shared/focus.css';
import './Footer.css';
import { FooterMoss } from './Footer.moss';
import { FooterOcean } from './Footer.ocean';
import { FooterMist } from './Footer.mist';

/** standard = container surface. ocean = the seabed: low, the logo, one line of links, the copyright (Footer.ocean.tsx). moss = one thin status row: logo, links, copyright (Footer.moss.tsx). mist = one row: name, up to 3 links, copyright (Footer.mist.tsx). */
export type FooterVariant = 'standard' | 'ocean' | 'moss' | 'mist';

/** Below 768px: columns = the link groups side by side as they fit (two at 390px). stack = one column. */
export type FooterCompactLayout = 'columns' | 'stack';

/** default = the usual spacing. airy = one step more inside and between the groups. */
export type FooterDensity = 'default' | 'airy';

/** none = still. bubbles = three outlined bubbles (ocean: five smaller, fainter ones) rise slowly at the end (motion.ambient); stopped under reduced motion or the page's motion pause. */
export type FooterAmbient = 'none' | 'bubbles';

/** ocean only. stack = the seabed (low). stage = a scene above (one screen with the band when the page ends), the band of information below (Footer.ocean.stage.tsx). */
export type FooterLayout = 'stack' | 'stage';

/** ocean only. underline = the link is underlined. bubble = a small bubble ring before the link; the other links fade. */
export type FooterLinkHover = 'underline' | 'bubble';

/** hidden = out of sight, still read aloud; shown while focus is inside. standard and ocean. */
export type FooterLogoVisibility = 'visible' | 'hidden';

const useIsoLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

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

/** stage only: where the scene's decoration goes. top = above the band. floor = the very bottom, under the base row. */
export type FooterScenePlacement = 'top' | 'floor';

export interface FooterProps {
  /** Default: the theme's default (standard). */
  variant?: FooterVariant;
  logo?: ReactNode;
  /** Short text under the logo. ocean: not shown. */
  description?: ReactNode;
  /** Link groups. Rendered in a <nav>. ocean: one line of links (groups flattened, titles dropped). */
  groups?: FooterGroup[];
  /** Accessible name of the link <nav>. Default: フッター. */
  navigationLabel?: string;
  /** e.g. "© 2026 Example". */
  copyright?: ReactNode;
  /** Link groups below 768px. Default: columns. ocean: ignored. */
  compactLayout?: FooterCompactLayout;
  /** Default: default. ocean: ignored. */
  density?: FooterDensity;
  /** A large, faint name sunk to the bottom, cut by the bottom and end edges. true = the logo's text. Not read aloud. */
  wordmark?: ReactNode | boolean;
  /** Slow decoration in the background. Default: none. stage: not used. */
  ambient?: FooterAmbient;
  /** ocean only. Default: stack. */
  layout?: FooterLayout;
  /** stage only: decoration in the scene above the band (aria-hidden), set in the band's container, at its bottom. e.g. Utakata with drive="rise" and fit="width". */
  scene?: ReactNode;
  /**
   * stage only: where `scene` goes. top = in the scene above the band, at its bottom. floor = the very bottom of the footer,
   * under the base row: sunk into the bottom edge, its top fading too (the water and the light stay above). Default: top.
   */
  scenePlacement?: FooterScenePlacement;
  /** stage only: an Effect layer under the whole footer (aria-hidden, behind the band). e.g. Shinkai. */
  effect?: ReactNode;
  /** standard and ocean. Default: visible. */
  logoVisibility?: FooterLogoVisibility;
  /** ocean only: e.g. "Built with …" with a link. stage: the end of the last row. stack: after the copyright. */
  credit?: ReactNode;
  /** stage only: a mark in the middle of the last row (aria-hidden), e.g. icons. */
  mark?: ReactNode;
  /** ocean only. Default: stage = bubble, stack = underline. */
  linkHover?: FooterLinkHover;
  /** ocean, layout="stack" only: the outline of the seabed's terrain along the bottom edge (aria-hidden), the end of the dive. Default: false. */
  seabed?: boolean;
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

/** Site footer: logo, link groups, copyright. ocean: Footer.ocean.tsx. moss: Footer.moss.tsx. */
export function Footer(props: FooterProps) {
  const resolved = useThemeVariant('Footer', props.variant, 'standard');
  if (resolved === 'moss') return <FooterMoss {...props} />;
  if (resolved === 'ocean') return <FooterOcean {...props} />;
  return <FooterStandard {...props} />;
}

function FooterStandard({
  variant,
  logo,
  logoVisibility = 'visible',
  description,
  groups,
  navigationLabel = 'フッター',
  copyright,
  compactLayout = 'columns',
  density = 'default',
  wordmark,
  ambient = 'none',
  className,
}: FooterProps) {
  const resolved = useThemeVariant('Footer', variant, 'standard');
  // wordmark={true}: the logo's text, read once it is rendered
  const logoRef = useRef<HTMLDivElement>(null);
  const [logoText, setLogoText] = useState('');
  useIsoLayoutEffect(() => {
    if (wordmark === true) setLogoText(logoRef.current?.textContent?.trim() ?? '');
  }, [wordmark, logo]);
  const mark = wordmark === true ? logoText : wordmark === false ? null : wordmark;
  if (resolved === 'mist') return <FooterMist logo={logo} groups={groups} navigationLabel={navigationLabel} copyright={copyright} className={className} />;
  return (
    <footer
      className={cx('nf-footer', className)}
      data-variant={resolved}
      data-compact={compactLayout === 'stack' ? 'stack' : undefined}
      data-density={density === 'airy' ? 'airy' : undefined}
      data-wordmark={mark ? '' : undefined}
      data-logo={logoVisibility === 'hidden' ? 'hidden' : undefined}
    >
      <div className="nf-container nf-footer__inner">
        {(logo || description) && (
          <div className="nf-footer__brand">
            {logo && (
              <div ref={logoRef} className="nf-footer__logo">
                {logo}
              </div>
            )}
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
      {mark && (
        <span className="nf-footer__wordmark" aria-hidden="true">
          {mark}
        </span>
      )}
      {ambient === 'bubbles' && (
        <span className="nf-footer__bubbles" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
    </footer>
  );
}

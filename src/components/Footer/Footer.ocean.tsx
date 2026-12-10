import { cloneElement, useEffect, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import type { FooterLink, FooterProps } from './Footer';
import './Footer.css';
import './Footer.ocean.css';
import { FooterOceanStage } from './Footer.ocean.stage';

const useIsoLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

export function OceanAnchor({ link }: { link: FooterLink }) {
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
}

/** Footer of the Ocean Theme (variant="ocean"): layout="stack" (the seabed, default) or "stage" (Footer.ocean.stage.tsx). */
export function FooterOcean(props: FooterProps) {
  return props.layout === 'stage' ? <FooterOceanStage {...props} /> : <FooterOceanStack {...props} />;
}

/**
 * layout="stack": the seabed at the bottom of the last band.
 * Low: the logo, one line of links (the groups flattened in order, their titles dropped), the copyright (and the credit after it).
 * Keeps wordmark and ambient. Ignores description, compactLayout, density, scene, effect and mark.
 */
function FooterOceanStack({
  logo,
  groups,
  navigationLabel = 'フッター',
  copyright,
  credit,
  wordmark,
  ambient = 'none',
  logoVisibility = 'visible',
  linkHover = 'underline',
  className,
}: FooterProps) {
  const logoRef = useRef<HTMLDivElement>(null);
  const [logoText, setLogoText] = useState('');
  useIsoLayoutEffect(() => {
    if (wordmark === true) setLogoText(logoRef.current?.textContent?.trim() ?? '');
  }, [wordmark, logo]);
  const mark = wordmark === true ? logoText : wordmark === false ? null : wordmark;
  // one line: every group's links in order, each href once
  const links = (groups ?? []).flatMap((g) => g.links).filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i);
  return (
    <footer
      className={cx('nf-footer', 'nf-footer-ocean', className)}
      data-wordmark={mark ? '' : undefined}
      data-logo={logoVisibility === 'hidden' ? 'hidden' : undefined}
      data-link-hover={linkHover === 'bubble' ? 'bubble' : undefined}
    >
      <div className="nf-container nf-footer-ocean__inner">
        {logo && (
          <div ref={logoRef} className="nf-footer__logo">
            {logo}
          </div>
        )}
        {links.length > 0 && (
          <nav className="nf-footer-ocean__nav" aria-label={navigationLabel}>
            <ul className="nf-footer-ocean__links">
              {links.map((l) => (
                <li key={l.href}>
                  <OceanAnchor link={l} />
                </li>
              ))}
            </ul>
          </nav>
        )}
        {/* the last row: the copyright, and the bubbles rising at its end (clear of the links above) */}
        {(copyright || credit || ambient === 'bubbles') && (
          <div className="nf-footer-ocean__base">
            {copyright && <p className="nf-footer-ocean__copyright">{copyright}</p>}
            {credit && <p className="nf-footer-ocean__copyright nf-footer__credit">{credit}</p>}
            {ambient === 'bubbles' && (
              <span className="nf-footer__bubbles" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            )}
          </div>
        )}
      </div>
      {mark && (
        <span className="nf-footer__wordmark" aria-hidden="true">
          {mark}
        </span>
      )}
    </footer>
  );
}

'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { cx } from '../_shared/cx';
import { riseOnView, RISE_TARGET_ATTRIBUTE } from '../../motion/riseOnView';
import type { FooterProps } from './Footer';
import { OceanAnchor } from './Footer.ocean';
import './Footer.css';
import './Footer.ocean.css';

const useIsoLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Footer, variant="ocean" layout="stage": a scene above, the band of information below.
 * When the page ends, scene + band fill one screen from 768px (bounded by shares of the band's content width,
 * Footer.ocean.css); below 768px the scene is a share of the content width.
 * Measures, on the footer: --nf-footer-band (the band without its top room), --nf-footer-content (the band's content width)
 * and --nf-scene-unit (the scene's height, the length unit of the Effect).
 * --nf-rise (riseOnView): melted while out of view, formed once the scene's [data-nf-rise-target] (else the scene) is 60% in view.
 * Ignores compactLayout, density, wordmark and ambient.
 */
export function FooterOceanStage({
  logo,
  description,
  groups,
  navigationLabel = 'フッター',
  copyright,
  credit,
  mark,
  scene,
  scenePlacement = 'top',
  effect,
  logoVisibility = 'visible',
  linkHover = 'bubble',
  className,
}: FooterProps) {
  const rootRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const floor = scenePlacement === 'floor' && !!scene;
  const moving = !!(scene || effect);

  // the band's height and content width, the scene's height (again once the fonts are in)
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    const band = bandRef.current;
    const sceneEl = sceneRef.current;
    if (!root || !band || !sceneEl || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const cs = getComputedStyle(band);
      const content = band.clientWidth - (parseFloat(cs.paddingInlineStart) || 0) - (parseFloat(cs.paddingInlineEnd) || 0);
      const height = band.offsetHeight - (parseFloat(cs.paddingBlockStart) || 0);
      if (content > 0) root.style.setProperty('--nf-footer-content', `${Math.round(content)}px`);
      if (height > 0) root.style.setProperty('--nf-footer-band', `${Math.round(height)}px`);
      if (sceneEl.offsetHeight > 0) root.style.setProperty('--nf-scene-unit', `${sceneEl.offsetHeight}px`);
    };
    measure();
    // write on the next frame, not inside the observer: a write there resizes the scene (its height reads these
    // values) after the observer has delivered, and the browser reports a ResizeObserver loop. One write per frame.
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(band);
    ro.observe(sceneEl);
    let alive = true;
    document.fonts?.ready.then(() => alive && schedule());
    return () => {
      alive = false;
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // the light: only with something to move
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !moving) return;
    // floor: the floor's box (its words sink past the bottom edge, so they are never 60% in view themselves)
    const target = floor ? floorRef.current : (sceneRef.current?.querySelector(`[${RISE_TARGET_ATTRIBUTE}]`) ?? sceneRef.current);
    return riseOnView(root, { target, threshold: 0.6 });
  }, [moving, floor]);

  return (
    <footer
      ref={rootRef}
      className={cx('nf-footer', 'nf-footer-ocean', className)}
      data-layout="stage"
      data-logo={logoVisibility === 'hidden' ? 'hidden' : undefined}
      data-link-hover={linkHover === 'bubble' ? 'bubble' : undefined}
    >
      {effect && (
        <div className="nf-footer__effect" aria-hidden="true">
          {effect}
        </div>
      )}
      <div ref={sceneRef} className="nf-footer__scene" aria-hidden="true">
        {scene && !floor && <div className="nf-container nf-footer__scene-inner">{scene}</div>}
      </div>
      <div ref={bandRef} className="nf-container nf-footer-ocean__band">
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
                      <OceanAnchor link={l} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
        {(copyright || mark || credit) && (
          <div className="nf-footer__base">
            {copyright && <p className="nf-footer__legal">{copyright}</p>}
            {mark && (
              <span className="nf-footer__mark" aria-hidden="true">
                {mark}
              </span>
            )}
            {credit && <p className="nf-footer__credit">{credit}</p>}
          </div>
        )}
      </div>
      {floor && (
        <div ref={floorRef} className="nf-container nf-footer__floor" aria-hidden="true">
          {scene}
        </div>
      )}
    </footer>
  );
}

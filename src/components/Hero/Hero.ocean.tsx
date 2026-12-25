import { useLayoutEffect, useRef } from 'react';
import { ArrowDownIcon } from '../../icons';
import { cx } from '../_shared/cx';
import type { HeroProps } from './Hero';
import '../_shared/shared.css';
import '../_shared/focus.css';
import './Hero.css';
import './Hero.ocean.css';

/**
 * Hero of the Ocean Theme (variant="ocean"): the water's surface, the first full-screen band of a dive.
 * The title sits at the bottom; under it, a link to the next band (diveHref). Ignores media.
 */
export function HeroOcean({ title, lead, actions, eyebrow, background, effect, headingLevel = 1, id, diveHref, diveLabel = '潜る', className }: HeroProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // right edge of the text, as --nf-hero-text-end (Hero.css: the effect stays quiet up to there; same as Hero.tsx)
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!effect || !section || !content || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const left = section.getBoundingClientRect().left;
      let right = 0;
      for (const el of Array.from(content.children)) {
        if (el.classList.contains('nf-hero__actions')) {
          for (const c of Array.from(el.children)) right = Math.max(right, c.getBoundingClientRect().right);
        } else {
          const range = document.createRange();
          range.selectNodeContents(el);
          right = Math.max(right, range.getBoundingClientRect().right);
        }
      }
      section.style.setProperty('--nf-hero-text-end', `${Math.ceil(right - left)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(content);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [effect, title, lead, eyebrow, actions]);
  return (
    <section ref={sectionRef} id={id} className={cx('nf-hero', 'nf-hero-ocean', className)} data-has-background={background ? true : undefined}>
      <div className="nf-hero__background" aria-hidden="true">
        {background}
      </div>
      {effect && (
        <div className="nf-hero__effect" aria-hidden="true">
          {effect}
        </div>
      )}
      <div ref={contentRef} className="nf-container nf-hero__content">
        {eyebrow && <p className="nf-hero__eyebrow">{eyebrow}</p>}
        <Heading className="nf-hero__title">{title}</Heading>
        {lead && <p className="nf-hero__lead">{lead}</p>}
        {actions && <div className="nf-hero__actions">{actions}</div>}
      </div>
      {diveHref && (
        <div className="nf-container nf-hero-ocean__foot">
          <a className="nf-hero-ocean__dive" href={diveHref}>
            <ArrowDownIcon size={20} />
            <span>{diveLabel}</span>
          </a>
        </div>
      )}
    </section>
  );
}

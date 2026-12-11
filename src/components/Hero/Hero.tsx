import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import './Hero.css';
import { HeroOcean } from './Hero.ocean';
import { HeroMist } from './Hero.mist';
import './Hero.mist-words.css';

/**
 * standard = container surface. ocean = the water's surface: one full screen, the title at the bottom, a link to dive (Hero.ocean.tsx).
 * split = text + media (media): media on top below pc, on the right half (to the edge) from pc.
 * mist = a scene in mist: haze and rays over the background, the title clears once (Hero.mist.tsx).
 * mist-words = words only (no background, effect or media) in one narrow column (--nf-hero-mist-words-text-width).
 */
export type HeroVariant = 'standard' | 'ocean' | 'split' | 'mist' | 'mist-words';

declare module '../../themes/defineTheme' {
  interface ThemeComponentVariants {
    Hero: HeroVariant;
  }
}

export interface HeroProps {
  /** Default: the theme's default (standard). */
  variant?: HeroVariant;
  title: ReactNode;
  lead?: ReactNode;
  /** CTA buttons / links. */
  actions?: ReactNode;
  /** Short label above the title. */
  eyebrow?: ReactNode;
  /** Background image or decoration (decorative: aria-hidden). Replaces the variant's own background. */
  background?: ReactNode;
  /** Effect layer between background and content (decorative: aria-hidden, no pointer events). */
  effect?: ReactNode;
  /** Image / Media of the split variant (fills its area; mark it decorative when it is). Ignored by other variants. */
  media?: ReactNode;
  /** Heading level of the title. Default: 1. */
  headingLevel?: 1 | 2;
  /** id of the section, e.g. a DepthGauge target. */
  id?: string;
  /** ocean: the link to the next band ("dive"), e.g. "#surface-layer". None = no link. Ignored by other variants. */
  diveHref?: string;
  /** ocean: text of the dive link. Default: 潜る. */
  diveLabel?: ReactNode;
  className?: string;
}

/** Top-of-page section: heading, lead, CTAs over a background. ocean: Hero.ocean.tsx. mist: Hero.mist.tsx. */
export function Hero(props: HeroProps) {
  const resolved = useThemeVariant('Hero', props.variant, 'standard');
  if (resolved === 'mist') return <HeroMist {...props} />;
  return resolved === 'ocean' ? <HeroOcean {...props} /> : <HeroStandard {...props} />;
}

function HeroStandard({ variant, title, lead, actions, eyebrow, background, effect, media, headingLevel = 1, id, className }: HeroProps) {
  const resolved = useThemeVariant('Hero', variant, 'standard');
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // Right edge of the text (not of its boxes), as --nf-hero-text-end: the effect stays quiet up to there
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
    <section ref={sectionRef} id={id} className={cx('nf-hero', className)} data-variant={resolved} data-has-background={background ? true : undefined}>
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
      {resolved === 'split' && media && <div className="nf-hero__media">{media}</div>}
    </section>
  );
}

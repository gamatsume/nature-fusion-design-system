import { Children, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import { ChevronLeftIcon, ChevronRightIcon } from '../_shared/icons';
import './Carousel.css';

export type CarouselVariant = 'standard';

declare module '../../themes/defineTheme' {
  interface ThemeComponentVariants {
    Carousel: CarouselVariant;
  }
}

export interface CarouselProps {
  /** Default: the theme's default (standard). */
  variant?: CarouselVariant;
  /** Accessible name of the carousel. */
  label: string;
  /** One child = one slide. */
  children: ReactNode;
  /** Current slide (0-based), controlled. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
}

/** One slide at a time, previous / next buttons, no auto-rotation (WAI-ARIA APG Carousel). */
export function Carousel({
  variant,
  label,
  children,
  index,
  defaultIndex = 0,
  onIndexChange,
  prevLabel = '前のスライド',
  nextLabel = '次のスライド',
  className,
}: CarouselProps) {
  const resolved = useThemeVariant('Carousel', variant, 'standard');
  const slides = Children.toArray(children);
  const count = slides.length;
  const [inner, setInner] = useState(defaultIndex);
  const current = Math.min(Math.max(index ?? inner, 0), Math.max(count - 1, 0));
  const trackId = useId();
  // The position text ("2 / 4") changes when the slide has arrived, not when it starts moving
  const track = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(current);
  useEffect(() => {
    const el = track.current;
    if (!el || shown === current) return;
    const ms = parseFloat(getComputedStyle(el).transitionDuration) * 1000 || 0;
    if (!ms) return setShown(current);
    const done = () => setShown(current);
    el.addEventListener('transitionend', done, { once: true });
    const timer = setTimeout(done, ms + 50);
    return () => {
      el.removeEventListener('transitionend', done);
      clearTimeout(timer);
    };
  }, [current, shown]);

  const go = (to: number) => {
    const next = (to + count) % count; // wraps around
    if (index === undefined) setInner(next);
    onIndexChange?.(next);
  };

  return (
    <section
      className={cx('nf-carousel', className)}
      data-variant={resolved}
      aria-roledescription="carousel"
      aria-label={label}
    >
      {/* controls first in reading order (APG); shown under the slides */}
      {count > 1 && (
        <div className="nf-carousel__controls">
          <BaseButton className="nf-carousel__button" aria-label={prevLabel} aria-controls={trackId} onClick={() => go(current - 1)}>
            <ChevronLeftIcon width={20} height={20} />
          </BaseButton>
          <p className="nf-carousel__position" aria-live="polite" aria-atomic="true">
            {shown + 1} / {count}
          </p>
          <BaseButton className="nf-carousel__button" aria-label={nextLabel} aria-controls={trackId} onClick={() => go(current + 1)}>
            <ChevronRightIcon width={20} height={20} />
          </BaseButton>
        </div>
      )}
      <div className="nf-carousel__viewport">
        <div ref={track} id={trackId} className="nf-carousel__track" style={{ '--nf-carousel-index': current } as CSSProperties}>
          {slides.map((slide, i) => (
            <div
              key={i}
              className="nf-carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${count}`}
              inert={i !== current}
              data-current={i === current || undefined}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

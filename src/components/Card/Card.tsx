import { cloneElement, type ReactElement, type ReactNode } from 'react';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import './Card.css';

/** standard = surface + border. plain = no border, fill or shadow; grouped by spacing. */
export type CardVariant = 'standard' | 'plain';

declare module '../../themes/defineTheme' {
  interface ThemeComponentVariants {
    Card: CardVariant;
  }
}

export interface CardProps {
  /** Default: the theme's default (standard). */
  variant?: CardVariant;
  title: ReactNode;
  /** Link target. The heading link is stretched over the whole card. */
  href?: string;
  /** Router link for the heading, e.g. `<RouterLink to="/news/1" />`. */
  linkRender?: ReactElement;
  /** Image (`<img alt="">` when decorative). Shown at the top, 16:9. */
  media?: ReactNode;
  /** Date / category, shown above the title. */
  meta?: ReactNode;
  /** Body text. No other links or buttons inside a linked card. */
  children?: ReactNode;
  /** Heading level of the title. Default: 3. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/** Content summary. With `href`, the whole card is the heading's link. */
export function Card({ variant, title, href, linkRender, media, meta, children, headingLevel = 3, className }: CardProps) {
  const resolved = useThemeVariant('Card', variant, 'standard');
  const Heading = `h${headingLevel}` as const;
  const linked = !!(href || linkRender);
  const titleNode = !linked
    ? title
    : linkRender
      ? cloneElement(linkRender as ReactElement<{ className?: string; children?: ReactNode }>, {
          className: 'nf-card__link',
          children: title,
        })
      : (
          <a className="nf-card__link" href={href}>
            {title}
          </a>
        );
  return (
    <article className={cx('nf-card', className)} data-variant={resolved} data-linked={linked || undefined}>
      <div className="nf-card__body">
        <Heading className="nf-card__title">{titleNode}</Heading>
        {meta && <p className="nf-card__meta">{meta}</p>}
        {children && <div className="nf-card__text">{children}</div>}
      </div>
      {media && <div className="nf-card__media">{media}</div>}
    </article>
  );
}

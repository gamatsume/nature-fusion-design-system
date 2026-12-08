import { ReactElement, ReactNode } from 'react';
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
export declare function Card({ variant, title, href, linkRender, media, meta, children, headingLevel, className }: CardProps): import('react').JSX.Element;

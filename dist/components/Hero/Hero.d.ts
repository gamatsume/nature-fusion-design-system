import { ReactNode } from 'react';
/**
 * standard = container surface. ocean = the water's surface: one full screen, the title at the bottom, a link to dive (Hero.ocean.tsx).
 * split = text + media (media): media on top below pc, on the right half (to the edge) from pc.
 * mist = words only (no background, effect or media) in one narrow column (--nf-hero-mist-text-width).
 */
export type HeroVariant = 'standard' | 'ocean' | 'split' | 'mist';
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
/** Top-of-page section: heading, lead, CTAs over a background. ocean: Hero.ocean.tsx. */
export declare function Hero(props: HeroProps): import('react').JSX.Element;

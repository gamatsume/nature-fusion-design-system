import { ReactNode } from 'react';
/**
 * standard = container surface. ocean = full-bleed deep sea with light from the surface.
 * split = text + media (media): media on top below pc, on the right half (to the edge) from pc.
 */
export type HeroVariant = 'standard' | 'ocean' | 'split';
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
    className?: string;
}
/** Top-of-page section: heading, lead, CTAs over a background. */
export declare function Hero({ variant, title, lead, actions, eyebrow, background, effect, media, headingLevel, className }: HeroProps): import('react').JSX.Element;

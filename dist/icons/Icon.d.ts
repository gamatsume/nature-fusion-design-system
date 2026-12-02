import { SVGProps } from 'react';
import { Glyph } from './glyph';
export type IconSize = 16 | 20 | 24;
/** = the weight of the text beside the icon: regular (400–500) / semibold (600–700). */
export type IconWeight = 'regular' | 'semibold';
/** Stroke width in px (screen px: the stroke does not scale with the icon). The only stroke widths for icons. */
export declare const iconStroke: Record<IconSize, Record<IconWeight, number>>;
export declare const iconSizes: readonly [16, 20, 24];
export declare const iconWeights: readonly ["regular", "semibold"];
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'fill' | 'stroke' | 'strokeWidth' | 'width' | 'height' | 'viewBox'> {
    /** Rendered size in px. Default 16. */
    size?: IconSize;
    /** Stroke weight, matched to the text beside the icon. Default: the weight of the text the icon sits in (`--nf-icon-weight`). */
    weight?: IconWeight;
    /** Selected / current: filled shapes (only glyphs with a filled variant). */
    filled?: boolean;
    /** Accessible name — only when the icon stands alone and carries meaning. Without it the icon is aria-hidden. */
    label?: string;
}
/** Weight actually drawn: dense glyphs stay regular at 16px. */
export declare const strokeWeight: (glyph: Glyph, size: IconSize, weight: IconWeight) => IconWeight;
/** Frame for every icon: 24 grid, currentColor, caps and joins from Shape (`--nf-icon-line-cap / -join`, icon.css). */
export declare function Icon({ glyph, size, weight, filled, label, style, ...props }: IconProps & {
    glyph: Glyph;
}): import('react').JSX.Element;
/** Named icon component for a glyph. */
export declare const createIcon: (glyph: Glyph) => {
    (props: IconProps): import('react').JSX.Element;
    displayName: string;
    glyph: Glyph;
} & {
    glyph: Glyph;
};

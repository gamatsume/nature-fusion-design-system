import { useId, type SVGProps } from 'react';
import { hasFilled, type Glyph } from './glyph';

export type IconSize = 16 | 20 | 24;
/** = the weight of the text beside the icon: regular (400–500) / semibold (600–700). */
export type IconWeight = 'regular' | 'semibold';

/** Stroke width in px (screen px: the stroke does not scale with the icon). The only stroke widths for icons. */
export const iconStroke: Record<IconSize, Record<IconWeight, number>> = {
  16: { regular: 1.5, semibold: 2 },
  20: { regular: 1.5, semibold: 2 },
  24: { regular: 2, semibold: 2.5 },
};

export const iconSizes = [16, 20, 24] as const satisfies readonly IconSize[];
export const iconWeights = ['regular', 'semibold'] as const satisfies readonly IconWeight[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'fill' | 'stroke' | 'strokeWidth' | 'width' | 'height' | 'viewBox'> {
  /** Rendered size in px. Default 16. */
  size?: IconSize;
  /** Stroke weight, matched to the text beside the icon. Default regular. */
  weight?: IconWeight;
  /** Selected / current: filled shapes (only glyphs with a filled variant). */
  filled?: boolean;
  /** Accessible name — only when the icon stands alone and carries meaning. Without it the icon is aria-hidden. */
  label?: string;
}

/** Weight actually drawn: dense glyphs stay regular at 16px. */
export const strokeWeight = (glyph: Glyph, size: IconSize, weight: IconWeight): IconWeight =>
  glyph.dense && size === 16 ? 'regular' : weight;

/** Fill changes (outline ⇄ filled) follow Motion's shimmer. */
const fade = { transition: 'fill-opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing), opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing)' };

/** Frame for every icon: 24 grid, currentColor, round caps and joins. */
export function Icon({ glyph, size = 16, weight = 'regular', filled = false, label, ...props }: IconProps & { glyph: Glyph }) {
  const fillOn = filled && hasFilled(glyph);
  const cuts = glyph.parts.filter((p) => p.cut);
  const maskId = 'nf-icon-cut-' + useId().replace(/[^\w-]/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={iconStroke[size][strokeWeight(glyph, size, weight)]}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      data-icon={glyph.name}
      data-filled={fillOn || undefined}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...props}
    >
      {cuts.length > 0 && (
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          {cuts.map((p, i) => (
            <path key={i} d={p.d} stroke="#000" fill={p.fill === 'always' ? '#000' : 'none'} vectorEffect="non-scaling-stroke" />
          ))}
        </mask>
      )}
      {glyph.parts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.fill ? 'currentColor' : undefined}
          // outline ⇄ filled: the fill fades in, cut details fade out (Motion: shimmer)
          fillOpacity={p.fill === 'filled' && !fillOn ? 0 : undefined}
          opacity={p.cut && fillOn ? 0 : undefined}
          mask={cuts.length > 0 && p.fill === 'filled' ? `url(#${maskId})` : undefined}
          vectorEffect="non-scaling-stroke"
          style={p.fill === 'filled' || p.cut ? fade : undefined}
        />
      ))}
    </svg>
  );
}

/** Named icon component for a glyph. */
export const createIcon = (glyph: Glyph) => {
  const Component = (props: IconProps) => <Icon glyph={glyph} {...props} />;
  Component.displayName = glyph.name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase()) + 'Icon';
  Component.glyph = glyph;
  return Component as typeof Component & { glyph: Glyph };
};

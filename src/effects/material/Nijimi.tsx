import type { CSSProperties, ElementType, ReactNode } from 'react';
import './material.css';

export interface NijimiProps {
  /** Element. Default: span. */
  as?: ElementType;
  /** Heading text in `--nf-color-surface-on-fill`. */
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

/**
 * Strength of the halo (share of the text color) per mode. Two halos at most overlap behind the strokes:
 * strongest = 2 × this (check:effects: large text 3:1).
 */
export const NIJIMI_HALO = { light: 0.22, dark: 0.18 } as const;

/**
 * 滲み (Nijimi): the edges of a heading bleed toward where the light travels (`--nf-light-angle`) and slowly swell and ebb.
 * Light: damp air; dark: a glow. Reduced motion / the page's motion pause: the bleed stays, still.
 */
export function Nijimi({ as: As = 'span', children, className, style, id }: NijimiProps) {
  return (
    <As id={id} className={['nf-nijimi', className].filter(Boolean).join(' ')} style={style}>
      {children}
    </As>
  );
}

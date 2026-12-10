import type { CSSProperties, ElementType, ReactNode } from 'react';
import { fogTiles } from './noise';
import './material.css';

export interface AsamoyaProps {
  /** Element. Default: span. */
  as?: ElementType;
  /** Text of 24px or more, in `--nf-color-surface-on-fill`. */
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

/**
 * Color of the fog per mode. Light: a step darker than the ground (surface-container-high), so the band shows beside the
 * text too; a pale veil on white showed only on the strokes. Dark: the veil.
 */
export const ASAMOYA_VEIL = { light: '--nf-color-surface-container-high-fill', dark: '--nf-color-effect-veil' } as const;
/** Strongest fog over the text per mode (alpha of ASAMOYA_VEIL). Large text keeps 3:1 (check:effects). */
export const ASAMOYA_FOG = { light: 0.26, dark: 0.45 } as const;

/**
 * 朝靄 (Asamoya): a mottled band of morning mist drifts slowly across large text (`motion-drift-s`, looped).
 * The text stays real text. Reduced motion / the page's motion pause: the band stands still.
 */
export function Asamoya({ as: As = 'span', children, className, style, id }: AsamoyaProps) {
  return (
    <As
      id={id}
      className={['nf-asamoya', className].filter(Boolean).join(' ')}
      style={{ '--nf-asamoya-fog': fogTiles().band, ...style } as CSSProperties}
    >
      {children}
    </As>
  );
}

import type { CSSProperties } from 'react';
import { fogTiles } from './noise';
import './material.css';

export interface TogasumiProps {
  /** The bottom melts into the ground (`--nf-color-surface-fill`). Default true. */
  ground?: boolean;
  className?: string;
}

/**
 * 遠霞 (Togasumi): two layers of haze (`--nf-color-effect-veil`) drift the opposite way at different speeds
 * (`motion-drift-m` / `-l`). A layer over an image (absolute, fills its positioned parent). Decorative.
 * Reduced motion / the page's motion pause: the haze stands still.
 */
export function Togasumi({ ground = true, className }: TogasumiProps) {
  const t = fogTiles();
  return (
    <div
      className={['nf-material-layer', 'nf-togasumi', className].filter(Boolean).join(' ')}
      data-ground={ground || undefined}
      style={{ '--nf-togasumi-near': t.near, '--nf-togasumi-far': t.far } as CSSProperties}
      aria-hidden="true"
    >
      <div className="nf-togasumi__haze" />
      <div className="nf-togasumi__haze" data-far="" />
    </div>
  );
}

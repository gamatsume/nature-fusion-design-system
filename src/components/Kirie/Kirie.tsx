'use client';
import { useEffect, useRef } from 'react';
import { cx } from '../_shared/cx';
import { Media, type MediaProps } from '../Media';
import { ImageEffectLayer } from '../../effects/material/ImageEffectLayer';
import { useReveal } from '../../effects/material/motion';
import type { ImageEffectName } from '../../effects/material/catalog';
import './Kirie.css';

export type KirieEffect = ImageEffectName;

export interface KirieProps extends MediaProps {
  /**
   * Fog, haze or light over the picture (decorative): kiribare = clears out of the fog once; kumorigarasu = fogged glass,
   * the pointer's trail clears; togasumi = drifting haze, the bottom melts into the ground; kobo = rays of light with dust.
   * kumorigarasu: decorative pictures only (`decorative`; or, without `children`, alt="" and no `label`): it clears by
   * pointer alone (not by keyboard). On other pictures it is not applied (a warning in development).
   * None: a plain Media.
   */
  effect?: KirieEffect;
}

/**
 * Kirie (霧絵). For the Mist Theme; other Themes are not designed for it.
 * A Media with fog, haze or light over the picture (the material effects Kiribare, Kumorigarasu, Togasumi, Kobo).
 * Takes every prop of Media. The layer lies in the frame, over the picture; the caption stays clear.
 * prefers-reduced-motion and the page's motion pause: the final look (cleared; haze and rays standing still; no fogged
 * glass). Print: the cleared picture, without layers.
 */
export function Kirie({ effect, src, alt = '', children, placeholder, ratio, loading = 'lazy', label, decorative, className, ...media }: KirieProps) {
  // Kumorigarasu only over a decorative picture (it cannot be cleared by keyboard). Own media (children): only with decorative
  const blocked = effect === 'kumorigarasu' && !(decorative || (!children && !alt && !label));
  const fx = blocked ? undefined : effect;
  useEffect(() => {
    if (blocked && import.meta.env?.DEV)
      console.warn('Kirie: effect="kumorigarasu" is for decorative pictures only (decorative; or, without children, alt="" and no label). Not applied.');
  }, [blocked]);
  const veil = useRef<HTMLDivElement>(null);
  const reveal = useReveal(veil, fx === 'kiribare');
  const empty = !src && !children;
  return (
    <div className="nf-kirie" data-effect={fx} data-reveal={fx === 'kiribare' ? reveal : undefined}>
      <Media
        {...media}
        className={className}
        ratio={ratio ?? (empty ? '4 / 3' : undefined)}
        label={label}
        decorative={decorative}
      >
        {src ? <img src={src} alt={alt} loading={loading} /> : children ?? <div className="nf-media__placeholder">{placeholder}</div>}
        {fx && <ImageEffectLayer effect={fx} veilRef={veil} />}
      </Media>
    </div>
  );
}

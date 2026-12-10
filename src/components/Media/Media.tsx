import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { ImageEffectLayer, useReveal, type ImageEffectName } from '../../effects/material';
import { cx } from '../_shared/cx';
import './Media.css';

export type MediaEffect = ImageEffectName;

export interface MediaProps {
  /** Image URL. Without src and children: placeholder. */
  src?: string;
  /** Alternative text of the image. "" = decorative. */
  alt?: string;
  /** Own media instead of <img> (picture, video, svg). Fills the frame. */
  children?: ReactNode;
  /** Shown when there is no src and no children (e.g. an illustration). Default: the container color. */
  placeholder?: ReactNode;
  /** CSS aspect-ratio of the frame, e.g. "16 / 9". Default: the image's own; placeholder 4 / 3. */
  ratio?: string;
  /** How the media fills the frame. Default: cover. */
  fit?: 'cover' | 'contain';
  /** object-position, e.g. "50% 100%". Default: center. */
  position?: string;
  /** Text under the media (figcaption). */
  caption?: ReactNode;
  /** below (default): under the frame. overlay: a small label on the frame (captionPosition). */
  captionPlacement?: 'below' | 'overlay';
  /** Corner of the overlay caption. Default: bottom-end. */
  captionPosition?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
  /** Fills its parent (width and height 100%; the ratio is ignored). For slots and backdrops of a set size. */
  fill?: boolean;
  /** Accessible name of a placeholder or own media read as one image (role="img"). */
  label?: string;
  /** Hides the whole figure from assistive technology (decoration). */
  decorative?: boolean;
  /** From pc: edge to edge of the screen (100vw; or --nf-bleed-width). Put it where its parent is centred on the screen (in .nf-container). No rounded corners while it bleeds. */
  bleed?: boolean;
  /** Rounded corners (shape: corner-m). */
  rounded?: boolean;
  /**
   * Material effect on the media (decorative): kiribare = clears out of the fog once; kumorigarasu = fogged glass,
   * the pointer's trail clears; togasumi = drifting haze, the bottom melts into the ground; kobo = rays of light with dust.
   * kumorigarasu: decorative images only (`decorative`; or, without `children`, alt="" and no `label`): it clears by pointer alone.
   * On other media it is not applied (a warning in development).
   */
  effect?: MediaEffect;
  /** img loading. Default: lazy. */
  loading?: 'lazy' | 'eager';
  className?: string;
  style?: CSSProperties;
}

/** Figure: image (or placeholder) in a frame of a fixed ratio, with an optional caption. */
export function Media({
  src,
  alt = '',
  children,
  placeholder,
  ratio,
  fit = 'cover',
  position,
  caption,
  captionPlacement = 'below',
  captionPosition = 'bottom-end',
  fill,
  label,
  decorative,
  rounded,
  bleed,
  loading = 'lazy',
  effect,
  className,
  style,
}: MediaProps) {
  const ref = useRef<HTMLElement>(null);
  // Kumorigarasu only over a decorative image (it cannot be cleared by keyboard). Own media (children): only with decorative
  const blocked = effect === 'kumorigarasu' && !(decorative || (!children && !alt && !label));
  const fx = blocked ? undefined : effect;
  useEffect(() => {
    if (blocked && import.meta.env?.DEV)
      console.warn('Media: effect="kumorigarasu" is for decorative images only (decorative; or, without children, alt="" and no label). Not applied.');
  }, [blocked]);
  const reveal = useReveal(ref, fx === 'kiribare');
  const empty = !src && !children;
  const frameRatio = ratio ?? (empty ? '4 / 3' : undefined);
  const Root = caption ? 'figure' : 'div';
  return (
    <Root
      ref={ref as never}
      className={cx('nf-media', bleed && 'nf-bleed', className)}
      data-fit={fit}
      data-caption={caption ? captionPlacement : undefined}
      data-caption-position={caption && captionPlacement === 'overlay' ? captionPosition : undefined}
      data-fill={fill || ratio === 'auto' || undefined}
      data-rounded={rounded || undefined}
      data-bleed={bleed || undefined}
      data-ratio={frameRatio ? '' : undefined}
      data-effect={fx}
      data-reveal={fx === 'kiribare' ? reveal : undefined}
      aria-hidden={decorative || undefined}
      style={{ ...(frameRatio && { '--nf-media-ratio': frameRatio }), ...(position && { '--nf-media-position': position }), ...style } as CSSProperties}
    >
      <div className="nf-media__frame" {...(label && !decorative ? { role: 'img', 'aria-label': label } : {})}>
        {src ? <img src={src} alt={alt} loading={loading} /> : children ?? <div className="nf-media__placeholder">{placeholder}</div>}
        {fx && <ImageEffectLayer effect={fx} />}
      </div>
      {caption && <figcaption className="nf-media__caption">{caption}</figcaption>}
    </Root>
  );
}

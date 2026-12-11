import { useId, useMemo, type CSSProperties } from 'react';
import { NatureTheme } from '@nf/themes';
import type { ThemeName } from '@nf/tokens';
import { pointCloud } from '@nf/effects/intro';
import './themeScene.css';
import oceanPhoto960 from './assets/images/home/h03-ocean-960.webp';
import oceanPhoto1456 from './assets/images/home/h03-ocean-1456.webp';

/** Photo layer of each scene (H-01〜05): the widths of one photo. Themes without a photo yet keep the drawn scene only. */
const scenePhotos: Partial<Record<ThemeName, { src: string; srcSet: string }>> = {
  ocean: { src: oceanPhoto1456, srcSet: `${oceanPhoto960} 960w, ${oceanPhoto1456} 1456w` },
};
/**
 * The photo's width on screen (object-fit: cover). Home: the band at the top in portrait up to 1023 (the screen's width);
 * otherwise the photo covers a screen-high scene, wider than the screen, so the largest. Card: the column (at most 960px).
 */
const photoSizes = {
  priority: '(max-width: 1023px) and (orientation: portrait) 100vw, 1456px',
  lazy: 'min(100vw, 960px)',
};

/** The Theme pages' card: what the scene shows (the scene itself is decorative). */
const sceneCaptions: Record<ThemeName, string> = {
  base: '木漏れ日の光の筋と塵（トークンで描いた図）',
  ocean: 'クジラの写真（Ocean の情景）',
  mist: '霧の中の石とその影（トークンで描いた図）',
  moss: '手前でぼけた葉と雫（トークンで描いた図）',
};

/** Point clouds of each scene (seeded SVG mask tiles, as in the Effects). */
const sceneClouds: Record<ThemeName, () => Record<string, string>> = {
  // Komorebi: dust in the shaft of light (月の光 in dark), leaves of the canopy
  base: () => ({
    '--scene-dust': pointCloud(241, 46, 7, [0.7, 2.2]),
    '--scene-leaves': pointCloud(467, 26, 19, [16, 38]),
  }),
  // Noctiluca: one group of plankton in the wake
  ocean: () => ({
    '--scene-plankton-a': pointCloud(293, 120, 3, [0.8, 2.2]),
    '--scene-plankton-b': pointCloud(409, 140, 11, [0.6, 1.6]),
  }),
  // grains of moss on the ground, in focus: larger and denser in front, smaller and sparser behind
  moss: () => ({
    '--scene-grains-near': pointCloud(197, 150, 5, [0.9, 2.2]),
    '--scene-grains-far': pointCloud(157, 60, 13, [0.4, 1.1]),
  }),
  // one stone on the ground: no point cloud
  mist: () => ({}),
};

/**
 * The scene of a theme: one subject, from Style tokens (color, light) and the Effects' point clouds, over a photo where one exists. Decorative.
 * Fills its positioned parent; still (the home adds its entrance in home.css).
 */
export function ThemeScene({ theme, photoLoading = 'priority' }: {
  theme: ThemeName;
  /** The photo: `priority` on the home (first view), `lazy` on the Theme pages' card (below the fold). */
  photoLoading?: 'priority' | 'lazy';
}) {
  const style = useMemo(() => sceneClouds[theme]() as CSSProperties, [theme]);
  const photo = scenePhotos[theme];
  return (
    <div className="theme-scene" data-scene={theme} aria-hidden="true" style={style}>
      <div className="theme-scene__sky" />
      {photo && (
        <picture className="theme-scene__photo">
          <source type="image/webp" srcSet={photo.srcSet} sizes={photoSizes[photoLoading]} />
          <img
            src={photo.src}
            alt=""
            decoding="async"
            loading={photoLoading === 'lazy' ? 'lazy' : undefined}
            fetchPriority={photoLoading === 'priority' ? 'high' : undefined}
          />
        </picture>
      )}
      <div className="theme-scene__shade" />
      <div className="theme-scene__light">
        <div className="theme-scene__subject">
          <div className="theme-scene__motes" />
        </div>
      </div>
    </div>
  );
}

/** Theme pages: the scene of `theme` as a still card, in that theme's tokens, with one line on what it shows. */
// Mode follows the page (Ocean only: fixed to dark).
export function ThemeSceneCard({ theme }: { theme: ThemeName }) {
  const captionId = useId();
  return (
    <figure className="theme-scene-figure" aria-labelledby={captionId}>
      <NatureTheme theme={theme} scope="element" className="theme-scene-card">
        <ThemeScene theme={theme} photoLoading="lazy" />
      </NatureTheme>
      <figcaption id={captionId} className="theme-scene-figure__caption">{sceneCaptions[theme]}</figcaption>
    </figure>
  );
}

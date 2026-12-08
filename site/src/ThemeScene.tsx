import { useMemo, type CSSProperties } from 'react';
import { NatureTheme } from '@nf/themes';
import type { ThemeName } from '@nf/tokens';
import { pointCloud } from '@nf/effects/intro';
import './themeScene.css';
import oceanPhoto from './assets/images/home/h03-ocean-1456.webp';

/** Photo layer of each scene (H-01〜05). Themes without a photo yet keep the drawn scene only. */
const scenePhotos: Partial<Record<ThemeName, string>> = { ocean: oceanPhoto };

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
  stone: () => ({}),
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
  return (
    <div className="theme-scene" data-scene={theme} aria-hidden="true" style={style}>
      <div className="theme-scene__sky" />
      {scenePhotos[theme] && (
        <div className="theme-scene__photo">
          <img
            src={scenePhotos[theme]}
            alt=""
            decoding="async"
            loading={photoLoading === 'lazy' ? 'lazy' : undefined}
            fetchPriority={photoLoading === 'priority' ? 'high' : undefined}
          />
        </div>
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

/** Theme pages: the scene of `theme` as a still card, in that theme's tokens. */
// Mode follows the page (Ocean only: fixed to dark).
export function ThemeSceneCard({ theme }: { theme: ThemeName }) {
  return (
    <NatureTheme theme={theme} scope="element" className="theme-scene-card">
      <ThemeScene theme={theme} photoLoading="lazy" />
    </NatureTheme>
  );
}

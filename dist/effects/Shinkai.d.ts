export type ShinkaiPattern = 'melt' | 'photo' | 'deep';
export interface ShinkaiProps {
    /**
     * melt = the underwater photo's scene redrawn without a photo (the light melts and sways); photo = effects on an
     * underwater photo (`src`); deep = caustics and a fan of shafts, without a photo. Default melt.
     */
    pattern?: ShinkaiPattern;
    /** photo: URL of the photo. None = photo draws nothing (the fallback background shows). */
    src?: string;
    /** Fixes the amount of light (0–1). None = `--nf-rise` at the element (none = 1). */
    rise?: number;
    /** One still frame, no motion. Default false. */
    still?: boolean;
    /** Runs on touch devices too (`pointer: coarse`). Default false: one still frame there. */
    allowTouch?: boolean;
    /** Runs under prefers-reduced-motion. Default false. The page's motion pause still stops it. */
    allowReducedMotion?: boolean;
    /** melt: the small lights round the source (the melting balls, the two drops, the warm discs). false = without them; the shaft, glow and motes stay. Default true. */
    glints?: boolean;
    className?: string;
}
/**
 * Deep sea (Shinkai): looking up from deep water at the far surface. WebGL2 on webglField.
 * melt = the photo's scene without a photo: a shaft from a source on the surface, metaball glints that melt
 * together, breathing light, a slow warp, bokeh and motes; photo = an underwater photo with ripples, glow, the
 * breathing beam and warm motes; deep = caustics, a fan of light shafts (tilted by --nf-light-angle) and marine snow.
 * Light = --nf-rise (0 = dim, 1 = full). Length unit = --nf-scene-unit (px), else its own height.
 * Off (reduced motion, touch, paused, `still`, data-motion="paused" on an ancestor): one still frame.
 * Made for Ocean (its roles and `current`); other themes are not tuned. Decorative.
 */
export declare function Shinkai(props: ShinkaiProps): import('react').JSX.Element;

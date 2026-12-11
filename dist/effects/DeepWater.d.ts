export type DeepWaterPattern = 'photo' | 'deep';
export interface DeepWaterProps {
    /** photo = effects on an underwater photo (`src`); deep = drawn without a photo. Default deep. */
    pattern?: DeepWaterPattern;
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
    className?: string;
}
/**
 * Deep water (DeepWater): looking up from deep water at the far surface. WebGL2 on webglField.
 * photo = an underwater photo with ripples, glow, the breathing beam and warm motes; deep = caustics,
 * a fan of light shafts (tilted by --nf-light-angle) and marine snow, without a photo.
 * Light = --nf-rise (0 = dim, 1 = full). Length unit = --nf-scene-unit (px), else its own height.
 * Off (reduced motion, touch, paused, `still`, data-motion="paused" on an ancestor): one still frame.
 * Made for Ocean (its roles and `current`); other themes are not tuned. Decorative.
 */
export declare function DeepWater(props: DeepWaterProps): import('react').JSX.Element;

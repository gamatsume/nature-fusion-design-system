import { Rgb } from './webglField';
/**
 * Color rule for effects: colors come from the roles (effectColorRoles), never raw values.
 * An effect may raise the saturation of a role's color (brightness kept) up to × SATURATE_MAX,
 * and make it darker or brighter by a factor.
 */
export declare const SATURATE_MAX = 3;
/** Saturation × k (0 – SATURATE_MAX), brightness (Rec. 709 luma) kept. sRGB 0–1. */
export declare function saturate([r, g, b]: Rgb, k: number): Rgb;
/** Each channel × k (darker < 1 < brighter). sRGB 0–1. */
export declare function scaleRgb([r, g, b]: Rgb, k: number): Rgb;

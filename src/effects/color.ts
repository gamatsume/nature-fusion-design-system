import type { Rgb } from './webglField';

/**
 * Color rule for effects: colors come from the roles (effectColorRoles), never raw values.
 * An effect may raise the saturation of a role's color (brightness kept) up to × SATURATE_MAX,
 * and make it darker or brighter by a factor.
 */
export const SATURATE_MAX = 3;

/** Saturation × k (0 – SATURATE_MAX), brightness (Rec. 709 luma) kept. sRGB 0–1. */
export function saturate([r, g, b]: Rgb, k: number): Rgb {
  const s = Math.min(SATURATE_MAX, Math.max(0, k));
  const l = r * 0.2126 + g * 0.7152 + b * 0.0722;
  return [r, g, b].map((c) => Math.min(1, Math.max(0, l + (c - l) * s))) as Rgb;
}

/** Each channel × k (darker < 1 < brighter). sRGB 0–1. */
export function scaleRgb([r, g, b]: Rgb, k: number): Rgb {
  return [r, g, b].map((c) => Math.min(1, Math.max(0, c * k))) as Rgb;
}

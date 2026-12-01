import { RefObject } from 'react';
/**
 * A seeded point cloud as an SVG mask tile (irregular, unlike a CSS grid of dots).
 * A dot crossing the tile's edge is drawn again on the opposite side, so the tiles join without a cut.
 */
export declare function pointCloud(size: number, count: number, seed: number, radius: [number, number]): string;
/**
 * Once, when the element first comes into view: the light sweeps across its right part, clear of the
 * text (Hero sets --nf-hero-text-end; no room or below pc = no sweep), then fades — shows that it reacts to the pointer. While it runs the element
 * has `data-intro` (CSS may light it brighter / wider). Skipped under reduced motion, on touch devices and while motion is paused;
 * stops as soon as the pointer moves. Length = `--nf-motion-{motion}-duration` × `factor`.
 */
export declare function useIntroSweep(ref: RefObject<HTMLElement | null>, enabled: boolean, motion?: string, factor?: number): void;

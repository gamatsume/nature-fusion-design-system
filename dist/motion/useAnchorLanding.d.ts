import { AnchorLandingOptions } from './anchorLanding';
/**
 * In-page links: smooth scroll and a short emphasis of the landed heading (startAnchorLanding), while mounted.
 * Nothing moves under prefers-reduced-motion or while motion is paused.
 */
export declare function useAnchorLanding({ smooth, highlight, selector }?: AnchorLandingOptions): void;

/** Attribute on <html> that turns on the NF view transitions (motion.css). Set for the run by startViewTransition, or kept by the page. */
export declare const VIEW_TRANSITION_ATTRIBUTE = "data-nf-view-transition";
/**
 * Runs `update` (a DOM change) as a View Transition: page = fade out (settle) → fade in and rise (surface);
 * elements with the same view-transition-name before and after = one element that moves (swell).
 * No View Transitions API, prefers-reduced-motion, or motion paused: `update` runs at once.
 */
export declare function startViewTransition(update: () => void | Promise<void>): Promise<void>;

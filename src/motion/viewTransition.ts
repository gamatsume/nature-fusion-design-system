// No React: wrap React state updates in flushSync (react-dom) inside `update`.
import { motionAllowed } from './motionAllowed';
import './motion.css';

/** Attribute on <html> that turns on the NF view transitions (motion.css). Set for the run by startViewTransition, or kept by the page. */
export const VIEW_TRANSITION_ATTRIBUTE = 'data-nf-view-transition';

type DocumentWithTransition = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => { finished: Promise<void> };
};

/**
 * Runs `update` (a DOM change) as a View Transition: page = fade out (settle) → fade in and rise (surface);
 * elements with the same view-transition-name before and after = one element that moves (swell).
 * No View Transitions API, prefers-reduced-motion, or motion paused: `update` runs at once.
 */
export async function startViewTransition(update: () => void | Promise<void>): Promise<void> {
  const doc = typeof document === 'undefined' ? undefined : (document as DocumentWithTransition);
  if (!doc?.startViewTransition || !motionAllowed()) {
    await update();
    return;
  }
  const root = doc.documentElement;
  const kept = root.hasAttribute(VIEW_TRANSITION_ATTRIBUTE);
  root.setAttribute(VIEW_TRANSITION_ATTRIBUTE, '');
  try {
    await doc.startViewTransition(update).finished;
  } catch {
    /* skipped or aborted: the update has still run */
  } finally {
    if (!kept) root.removeAttribute(VIEW_TRANSITION_ATTRIBUTE);
  }
}

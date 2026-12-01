// No React: also used by non-React callers.
import { isMotionPaused } from '../components/MotionPreference/motionPause';

/** Motion may run: not prefers-reduced-motion and not paused (<html data-motion="paused">). false on the server. */
export function motionAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  if (isMotionPaused()) return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

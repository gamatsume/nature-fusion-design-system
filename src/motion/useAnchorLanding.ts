'use client';
import { useEffect } from 'react';
import { startAnchorLanding, type AnchorLandingOptions } from './anchorLanding';

/**
 * In-page links: smooth scroll and a short emphasis of the landed heading (startAnchorLanding), while mounted.
 * Nothing moves under prefers-reduced-motion or while motion is paused.
 */
export function useAnchorLanding({ smooth = true, highlight = true, selector }: AnchorLandingOptions = {}) {
  useEffect(() => startAnchorLanding({ smooth, highlight, selector }), [smooth, highlight, selector]);
}

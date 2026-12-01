import { isMotionPaused } from '../components/MotionPreference/motionPause';

export interface AmbientTimerOptions {
  /** Mean gap between events (ms). */
  mean: number;
  /** Shortest gap (ms). Events never come closer than this, also via fire(). */
  min: number;
  /** Called on each event. */
  onEvent: () => void;
}

export interface AmbientTimer {
  /** Starts (or resumes) the timer. */
  start(): void;
  /** Pauses; nothing fires until start(). */
  stop(): void;
  /** Changes mean / min; applies from the next gap. */
  set(options: Partial<Pick<AmbientTimerOptions, 'mean' | 'min'>>): void;
  /** Fires now unless the last event was less than `min` ago or motion is paused. Returns whether it fired. */
  fire(): boolean;
}

/**
 * Events at irregular intervals (a Poisson process with a floor): gaps = min + exponential(mean − min).
 * Used for things nature does now and then (a flash in the clouds, a drop on a puddle). No events while motion is paused.
 */
export function ambientTimer({ mean, min, onEvent }: AmbientTimerOptions): AmbientTimer {
  let id: ReturnType<typeof setTimeout> | undefined;
  let running = false;
  let last = -Infinity;
  const gap = () => min + -Math.log(1 - Math.random()) * Math.max(0, mean - min);
  const schedule = (ms = gap()) => {
    clearTimeout(id);
    id = setTimeout(() => {
      if (!running) return;
      // the page's motion pause: no event, the timer keeps its pace
      if (isMotionPaused()) return schedule();
      last = performance.now();
      onEvent();
      schedule();
    }, ms);
  };
  return {
    start() {
      if (running) return;
      running = true;
      schedule(Math.max(gap(), min - (performance.now() - last)));
    },
    stop() {
      running = false;
      clearTimeout(id);
    },
    set(next) {
      if (next.mean !== undefined) mean = next.mean;
      if (next.min !== undefined) min = next.min;
    },
    fire() {
      if (isMotionPaused() || performance.now() - last < min) return false;
      last = performance.now();
      onEvent();
      if (running) schedule();
      return true;
    },
  };
}

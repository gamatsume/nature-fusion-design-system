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
export declare function ambientTimer({ mean, min, onEvent }: AmbientTimerOptions): AmbientTimer;

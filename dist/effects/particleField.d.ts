import { RefObject } from 'react';
import { MotionName } from '../tokens';
import { EffectColorRole, EffectLight } from './params';
export interface FieldState {
    /** CSS px. */
    width: number;
    height: number;
    /** Seconds since the last frame (max 0.05). */
    dt: number;
    /** Seconds since start. */
    time: number;
    /** Smoothed pointer (pointerFollow), px relative to the element; v = px / s. */
    pointer: {
        x: number;
        y: number;
        vx: number;
        vy: number;
        active: boolean;
    };
    /** Resolved color of a semantic role (follows theme and mode). */
    color: (role: EffectColorRole) => string;
    /** Duration of a motion token (ms). */
    duration: (name: MotionName) => number;
    /** Light or dark, from the luminance of the surface color. */
    mode: 'light' | 'dark';
    /** The theme's light (--nf-light-angle / --nf-light-intensity): angle in rad (0 = from straight above, + = from the upper left), intensity 0–1. */
    light: EffectLight;
    /** One still frame (no motion). */
    still: boolean;
}
export interface ParticleFieldOptions<P> {
    /** Number of particles, or a function of the field (size). Changes add / remove. */
    count: number | ((field: FieldState) => number);
    /** New particle. `initial` = first fill (spread over the whole area). */
    create: (field: FieldState, initial: boolean) => P;
    /** Moves one particle. Return false to replace it with a new one. */
    update: (p: P, field: FieldState) => boolean;
    draw: (ctx: CanvasRenderingContext2D, p: P, field: FieldState) => void;
    /** Before the particles (e.g. a flash of the sky). */
    before?: (ctx: CanvasRenderingContext2D, field: FieldState) => void;
    /** After the particles (e.g. ripples). Return true while it still moves (keeps frames with count 0). */
    after?: (ctx: CanvasRenderingContext2D, field: FieldState) => boolean | void;
    /** Pointer smoothing (motion set). false = no pointer. Default: current. */
    follow?: MotionName | false;
    /** Cap of the canvas resolution. Default 2. */
    maxDpr?: number;
    allowTouch?: boolean;
    allowReducedMotion?: boolean;
    /** Virtual pointer on a slow path (pointerFollow demo). */
    demo?: boolean;
    /** Draws one still frame and stops (also under reduced motion / on touch). */
    still?: boolean;
    onEnabledChange?: (enabled: boolean) => void;
}
export interface ParticleField<P> {
    /** Replaces callbacks / count (flags that change the setup need a new field). */
    update: (options: Partial<ParticleFieldOptions<P>>) => void;
    /** Requests frames again (after an event, when it was idle). */
    wake: () => void;
    destroy: () => void;
}
/**
 * Canvas particle field on `element` (a <canvas> is added inside): creates, moves and draws particles,
 * resized to the element with devicePixelRatio capped by `maxDpr`.
 * Draws only while enabled, on screen and the tab is visible; with no particles and nothing moving, no frames.
 * Off under reduced motion and on touch devices (unless allowed), and while motion is paused. Returns a controller.
 */
export declare function particleField<P>(element: HTMLElement, initial: ParticleFieldOptions<P>): ParticleField<P>;
/**
 * React: runs particleField on `ref.current`. Callbacks and count follow every render;
 * follow / demo restart only the pointer; maxDpr / allowTouch / allowReducedMotion / still rebuild the field.
 * Returns [enabled, controller ref].
 */
export declare function useParticleField<P>(ref: RefObject<HTMLElement | null>, options: Omit<ParticleFieldOptions<P>, 'onEnabledChange'>): [boolean, RefObject<ParticleField<P> | null>];
/**
 * A soft round sprite of `color` (cached): `core` = share of the radius at full strength (0–1).
 * Draw with drawImage(sprite, x - r, y - r, 2r, 2r) and globalAlpha.
 */
export declare function glowSprite(color: string, core?: number): HTMLCanvasElement;

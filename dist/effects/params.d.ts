import { ComponentType } from 'react';
import { ThemeEffectName } from '../themes/defineTheme';
import { Mode, MotionName, ThemeName } from '../tokens';
/** Color roles an effect may draw with → semantic CSS variable. Effects never take raw colors or status colors. */
export declare const effectColorRoles: {
    readonly primary: "--nf-color-primary-fill";
    readonly secondary: "--nf-color-secondary-fill";
    readonly tertiary: "--nf-color-tertiary-fill";
    readonly 'primary-container': "--nf-color-primary-container-fill";
    readonly 'tertiary-container': "--nf-color-tertiary-container-fill";
    readonly 'secondary-container': "--nf-color-secondary-container-fill";
    readonly 'effect-blossom': "--nf-color-effect-blossom";
    readonly 'effect-ember': "--nf-color-effect-ember";
    readonly 'effect-sunlight': "--nf-color-effect-sunlight";
    readonly surface: "--nf-color-surface-fill";
    readonly 'surface-container-low': "--nf-color-surface-container-low-fill";
    readonly 'on-surface': "--nf-color-surface-on-fill";
    readonly 'on-surface-variant': "--nf-color-on-surface-variant";
    readonly 'inverse-primary': "--nf-color-inverse-primary";
    readonly outline: "--nf-color-outline";
};
export type EffectColorRole = keyof typeof effectColorRoles;
/** The theme's light, read from the Light tokens at the element. */
export interface EffectLight {
    /** Direction (rad): rotation from the top of the screen toward the left (azimuth), negative = toward the right. */
    angle: number;
    /** 0–1. */
    intensity: number;
}
/** --nf-light-angle / --nf-light-intensity at `element` (follows theme and mode). */
export declare function readLight(element: Element): EffectLight;
/** Brightness of an effect's light by the theme's light intensity: 0.7 (intensity 0) – 1 (intensity 1). Same as --nf-effect-light in effects.css. */
export declare const lightGain: (light: EffectLight) => number;
export declare const motionNames: readonly ["shimmer", "surface", "swell", "settle", "current"];
export interface RangeParam {
    type: 'range';
    min: number;
    max: number;
    step: number;
    default: number;
    label: string;
    /** Shown after the value (e.g. "°", "s"). */
    unit?: string;
}
export interface RoleParam<R extends EffectColorRole = EffectColorRole> {
    type: 'role';
    options: readonly R[];
    default: R;
    label: string;
}
export interface MotionParam {
    type: 'motion';
    default: MotionName;
    label: string;
}
export interface BooleanParam {
    type: 'boolean';
    default: boolean;
    label: string;
}
export type ParamSpec = RangeParam | RoleParam | MotionParam | BooleanParam;
export type ParamSchema = Record<string, ParamSpec>;
type ValueOf<P> = P extends RangeParam ? number : P extends RoleParam<infer R> ? R : P extends MotionParam ? MotionName : P extends BooleanParam ? boolean : never;
/** Prop values of a schema: { density: number; color: 'primary' | …; … }. */
export type ParamValues<S extends ParamSchema> = {
    -readonly [K in keyof S]: ValueOf<S[K]>;
};
/** Props every named effect takes besides its params. */
export interface EffectBaseProps {
    className?: string;
    /** Runs on touch devices too; a drag counts as the pointer. Default false (set by the playground, the docs' samples and scenes kept running, e.g. the Footer's stage). */
    allowTouch?: boolean;
    /** Runs under prefers-reduced-motion. Default false (playground: only after an explicit opt-in). The page's motion pause still stops it. */
    allowReducedMotion?: boolean;
    /** A virtual pointer drifts over it; the real pointer is ignored (previews). Default false. */
    demo?: boolean;
    /** One still frame, no motion (previews; shown under reduced motion too). Default false. */
    still?: boolean;
}
export type EffectProps<S extends ParamSchema> = Partial<ParamValues<S>> & EffectBaseProps;
/** Keeps literal types (option lists, defaults) of a schema. */
export declare function defineParams<const S extends ParamSchema>(schema: S): S;
/** Default value of every param. */
export declare function paramDefaults<S extends ParamSchema>(schema: S): ParamValues<S>;
/** Props with defaults filled in. */
export declare function withDefaults<S extends ParamSchema>(schema: S, props: Partial<ParamValues<S>>): ParamValues<S>;
/** One layer of color over the background at its strongest (for the contrast of text on top). */
export interface ContrastLayer {
    role: EffectColorRole;
    alpha: number;
}
export interface EffectPreset<S extends ParamSchema> {
    /** Kebab-case id (URL, code). */
    id: string;
    label: string;
    values: Partial<ParamValues<S>>;
}
export interface EffectDefinition<S extends ParamSchema = ParamSchema> {
    /** Registry key (a name in ThemeEffects). */
    name: ThemeEffectName;
    /** Component name. */
    title: string;
    /** Japanese name. */
    nameJa: string;
    /** One line. */
    description: string;
    component: ComponentType<EffectProps<S>>;
    params: S;
    presets: readonly EffectPreset<S>[];
    /** Strongest layers drawn over the background: [{ role, alpha }], bottom first. Points of radius < 3px are not counted. */
    contrast: (values: ParamValues<S>, mode: Mode) => readonly ContrastLayer[];
    /** Theme it suits (playground background). */
    theme?: ThemeName;
    /** Mode it is made for (light shows little of a glow). Omit = both. */
    bestMode?: Mode;
    /** Backdrop of its preview card (gallery). Omit = from bestMode / theme. */
    gallery?: {
        theme: ThemeName;
        mode: Mode;
    };
    /** Primitives it is built on. */
    primitives: readonly string[];
}
/** Effect metadata for the catalog (playground, docs). */
export declare function defineEffect<S extends ParamSchema>(definition: EffectDefinition<S>): EffectDefinition<S>;
export {};

import { EffectProps } from './params';
export declare const hotaruParams: {
    readonly count: {
        readonly type: "range";
        readonly min: 3;
        readonly max: 60;
        readonly step: 1;
        readonly default: 16;
        readonly label: "数";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "光の大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 0.6;
        readonly label: "漂う速さ";
    };
    readonly blink: {
        readonly type: "range";
        readonly min: 1.2;
        readonly max: 6;
        readonly step: 0.1;
        readonly default: 3.2;
        readonly label: "明滅の周期";
        readonly unit: "s";
    };
    readonly sync: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.2;
        readonly label: "明滅のそろい";
    };
    readonly attraction: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.5;
        readonly label: "ポインタに寄る";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.85;
        readonly label: "明るさ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["tertiary", "effect-sunlight", "effect-ember", "primary", "secondary"];
        readonly default: "tertiary";
        readonly label: "色";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "ポインタの追従";
    };
};
export type HotaruProps = EffectProps<typeof hotaruParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        hotaru: HotaruProps;
    }
}
/**
 * 蛍 (Hotaru): lights drift and slowly blink; they come to the pointer and circle it. Brightness follows --nf-light-intensity.
 * Blinks pull each other into step (sync), like Genji fireflies. particleField + pointerFollow. Decorative.
 */
export declare function Hotaru({ className, allowTouch, allowReducedMotion, demo, still, ...props }: HotaruProps): import('react').JSX.Element;
export declare const hotaru: import('./params').EffectDefinition<{
    readonly count: {
        readonly type: "range";
        readonly min: 3;
        readonly max: 60;
        readonly step: 1;
        readonly default: 16;
        readonly label: "数";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "光の大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 0.6;
        readonly label: "漂う速さ";
    };
    readonly blink: {
        readonly type: "range";
        readonly min: 1.2;
        readonly max: 6;
        readonly step: 0.1;
        readonly default: 3.2;
        readonly label: "明滅の周期";
        readonly unit: "s";
    };
    readonly sync: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.2;
        readonly label: "明滅のそろい";
    };
    readonly attraction: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.5;
        readonly label: "ポインタに寄る";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.85;
        readonly label: "明るさ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["tertiary", "effect-sunlight", "effect-ember", "primary", "secondary"];
        readonly default: "tertiary";
        readonly label: "色";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "ポインタの追従";
    };
}>;

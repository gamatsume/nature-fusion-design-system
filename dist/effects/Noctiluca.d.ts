import { EffectProps } from './params';
export declare const noctilucaParams: {
    /** Lag of the light. */
    readonly follow: {
        readonly type: "motion";
        readonly default: "current";
        readonly label: "光の追従";
    };
    /** Lag of the afterglow. */
    readonly trail: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "残光の追従";
    };
    readonly strength: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 1;
        readonly label: "濃さ";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 1.6;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "光の大きさ";
    };
    readonly density: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "夜光虫の量";
    };
};
export type NoctilucaProps = EffectProps<typeof noctilucaParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        noctiluca: NoctilucaProps;
    }
}
/**
 * 夜光虫 (Noctiluca): plankton light up where the pointer stirs the water, and the glow trails it.
 * pointerFollow + a soft glow and a dot field masked around the pointer. Brightness follows --nf-light-intensity. Decorative.
 */
export declare function Noctiluca({ follow, trail, strength, size, density, className, allowTouch, allowReducedMotion, demo, still, }: NoctilucaProps): import('react').JSX.Element;
export declare const noctiluca: import('./params').EffectDefinition<{
    /** Lag of the light. */
    readonly follow: {
        readonly type: "motion";
        readonly default: "current";
        readonly label: "光の追従";
    };
    /** Lag of the afterglow. */
    readonly trail: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "残光の追従";
    };
    readonly strength: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 1;
        readonly label: "濃さ";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 1.6;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "光の大きさ";
    };
    readonly density: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "夜光虫の量";
    };
}>;

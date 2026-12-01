import { EffectProps } from './params';
export declare const komorebiParams: {
    /** Lag of the light. */
    readonly follow: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "光の追従";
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
        readonly label: "木漏れ日の量";
    };
};
export type KomorebiProps = EffectProps<typeof komorebiParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        komorebi: KomorebiProps;
    }
}
/**
 * 木漏れ日 (Komorebi): light through leaves. Light mode: sun flecks under swaying leaf shadows,
 * slowly following the pointer. Dark mode: a small, warm flicker like the glow of a kiln.
 * The leaf shadows are cast and sway along --nf-light-angle; their depth follows --nf-light-intensity (effects.css). Decorative.
 */
export declare function Komorebi({ follow, strength, size, density, className, allowTouch, allowReducedMotion, demo, still }: KomorebiProps): import('react').JSX.Element;
export declare const komorebi: import('./params').EffectDefinition<{
    /** Lag of the light. */
    readonly follow: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "光の追従";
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
        readonly label: "木漏れ日の量";
    };
}>;

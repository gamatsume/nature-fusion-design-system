import { EffectProps } from './params';
export declare const shigureParams: {
    readonly density: {
        readonly type: "range";
        readonly min: 0.05;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.45;
        readonly label: "量";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "速さ";
    };
    readonly length: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "雨筋の長さ";
    };
    readonly angle: {
        readonly type: "range";
        readonly min: -30;
        readonly max: 30;
        readonly step: 1;
        readonly default: 8;
        readonly label: "傾き";
        readonly unit: "°";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.1;
        readonly max: 0.8;
        readonly step: 0.05;
        readonly default: 0.35;
        readonly label: "濃さ";
    };
    readonly puddle: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.4;
        readonly label: "水面の波紋";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["secondary", "primary", "tertiary", "on-surface-variant", "outline"];
        readonly default: "secondary";
        readonly label: "色";
    };
    readonly intermittent: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "降ったりやんだり";
    };
    readonly ripple: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "押した場所に波紋";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "波紋の速さ";
    };
};
export type ShigureProps = EffectProps<typeof shigureParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        shigure: ShigureProps;
    }
}
/**
 * 時雨 (Shigure): fine streaks of a passing shower; ripples spread where you press (and where drops land).
 * particleField + pointerRipple + ambientTimer. Decorative.
 */
export declare function Shigure({ className, allowTouch, allowReducedMotion, demo, still, ...props }: ShigureProps): import('react').JSX.Element;
export declare const shigure: import('./params').EffectDefinition<{
    readonly density: {
        readonly type: "range";
        readonly min: 0.05;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.45;
        readonly label: "量";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "速さ";
    };
    readonly length: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "雨筋の長さ";
    };
    readonly angle: {
        readonly type: "range";
        readonly min: -30;
        readonly max: 30;
        readonly step: 1;
        readonly default: 8;
        readonly label: "傾き";
        readonly unit: "°";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.1;
        readonly max: 0.8;
        readonly step: 0.05;
        readonly default: 0.35;
        readonly label: "濃さ";
    };
    readonly puddle: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.4;
        readonly label: "水面の波紋";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["secondary", "primary", "tertiary", "on-surface-variant", "outline"];
        readonly default: "secondary";
        readonly label: "色";
    };
    readonly intermittent: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "降ったりやんだり";
    };
    readonly ripple: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "押した場所に波紋";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "波紋の速さ";
    };
}>;

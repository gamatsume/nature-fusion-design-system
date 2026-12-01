import { EffectProps } from './params';
export declare const kagerouParams: {
    readonly horizon: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.75;
        readonly label: "地平の高さ（上 0 〜 下 1）";
    };
    readonly band: {
        readonly type: "range";
        readonly min: 0.15;
        readonly max: 0.8;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "帯の幅";
    };
    readonly amplitude: {
        readonly type: "range";
        readonly min: 1;
        readonly max: 14;
        readonly step: 1;
        readonly default: 5;
        readonly label: "揺らぎ";
        readonly unit: "px";
    };
    readonly scale: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "揺らぎの大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "速さ";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.1;
        readonly max: 0.6;
        readonly step: 0.05;
        readonly default: 0.25;
        readonly label: "濃さ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["on-surface-variant", "outline", "effect-ember", "effect-sunlight", "tertiary", "secondary"];
        readonly default: "effect-ember";
        readonly label: "空気の色";
    };
    readonly warmth: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 0.6;
        readonly step: 0.05;
        readonly default: 0;
        readonly label: "暖かさ（ember を混ぜる）";
    };
    readonly lines: {
        readonly type: "role";
        readonly options: readonly ["outline", "on-surface-variant", "primary", "tertiary"];
        readonly default: "outline";
        readonly label: "地平の線の色";
    };
    readonly mirage: {
        readonly type: "boolean";
        readonly default: false;
        readonly label: "逃げ水（地面の光る帯）";
    };
};
export type KagerouProps = EffectProps<typeof kagerouParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        kagerou: KagerouProps;
    }
}
/**
 * 陽炎 (Kagerou): heat haze. A band of warm air over the horizon whose lines waver; with `mirage`, a bright strip
 * on the ground (逃げ水). The bright streaks follow the Light tokens (side and intensity).
 * displacementField warps only this band (never the text). Decorative.
 */
export declare function Kagerou({ className, allowTouch, allowReducedMotion, demo, still, ...props }: KagerouProps): import('react').JSX.Element;
export declare const kagerou: import('./params').EffectDefinition<{
    readonly horizon: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.75;
        readonly label: "地平の高さ（上 0 〜 下 1）";
    };
    readonly band: {
        readonly type: "range";
        readonly min: 0.15;
        readonly max: 0.8;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "帯の幅";
    };
    readonly amplitude: {
        readonly type: "range";
        readonly min: 1;
        readonly max: 14;
        readonly step: 1;
        readonly default: 5;
        readonly label: "揺らぎ";
        readonly unit: "px";
    };
    readonly scale: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "揺らぎの大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.3;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "速さ";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.1;
        readonly max: 0.6;
        readonly step: 0.05;
        readonly default: 0.25;
        readonly label: "濃さ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["on-surface-variant", "outline", "effect-ember", "effect-sunlight", "tertiary", "secondary"];
        readonly default: "effect-ember";
        readonly label: "空気の色";
    };
    readonly warmth: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 0.6;
        readonly step: 0.05;
        readonly default: 0;
        readonly label: "暖かさ（ember を混ぜる）";
    };
    readonly lines: {
        readonly type: "role";
        readonly options: readonly ["outline", "on-surface-variant", "primary", "tertiary"];
        readonly default: "outline";
        readonly label: "地平の線の色";
    };
    readonly mirage: {
        readonly type: "boolean";
        readonly default: false;
        readonly label: "逃げ水（地面の光る帯）";
    };
}>;

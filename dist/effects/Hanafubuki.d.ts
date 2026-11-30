import { EffectProps } from './params';
export declare const hanafubukiParams: {
    readonly density: {
        readonly type: "range";
        readonly min: 0.05;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.65;
        readonly label: "量";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "花びらの大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 0.8;
        readonly label: "速さ";
    };
    readonly wind: {
        readonly type: "range";
        readonly min: -1;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.45;
        readonly label: "風";
    };
    readonly flutter: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "舞い";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.55;
        readonly label: "濃さ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["effect-blossom", "effect-sunlight", "tertiary", "primary", "secondary"];
        readonly default: "effect-blossom";
        readonly label: "色";
    };
    readonly interaction: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "ポインタの風で舞う";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "current";
        readonly label: "ポインタの追従";
    };
};
export type HanafubukiProps = EffectProps<typeof hanafubukiParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        hanafubuki: HanafubukiProps;
    }
}
/**
 * 花吹雪 (Hanafubuki): sakura petals tumble down on the wind; the pointer's wind lifts and swirls them.
 * particleField + pointerFollow. Decorative.
 */
export declare function Hanafubuki({ className, allowTouch, allowReducedMotion, demo, still, ...props }: HanafubukiProps): import('react').JSX.Element;
export declare const hanafubuki: import('./params').EffectDefinition<{
    readonly density: {
        readonly type: "range";
        readonly min: 0.05;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.65;
        readonly label: "量";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.5;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "花びらの大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 0.8;
        readonly label: "速さ";
    };
    readonly wind: {
        readonly type: "range";
        readonly min: -1;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.45;
        readonly label: "風";
    };
    readonly flutter: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "舞い";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.55;
        readonly label: "濃さ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["effect-blossom", "effect-sunlight", "tertiary", "primary", "secondary"];
        readonly default: "effect-blossom";
        readonly label: "色";
    };
    readonly interaction: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "ポインタの風で舞う";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "current";
        readonly label: "ポインタの追従";
    };
}>;

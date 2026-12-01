import { EffectProps } from './params';
export declare const inazumaParams: {
    readonly frequency: {
        readonly type: "range";
        readonly min: 0.1;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.35;
        readonly label: "頻度";
    };
    readonly intensity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "明るさ";
    };
    readonly branches: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.5;
        readonly label: "枝分かれ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["primary", "secondary", "tertiary", "effect-ember", "on-surface"];
        readonly default: "primary";
        readonly label: "色";
    };
    readonly interaction: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "ポインタの近くに落ちる";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "光の減衰";
    };
};
export type InazumaProps = EffectProps<typeof inazumaParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        inazuma: InazumaProps;
    }
}
/**
 * 稲妻 (Inazuma): far in the clouds the sky lights now and then; near the pointer, a bolt runs down along --nf-light-angle.
 * Flashes are short and rare (≤ 2 per second, small change of brightness). Pressing calls one.
 * particleField (no particles) + ambientTimer + pointerFollow + pointerRipple. Decorative.
 */
export declare function Inazuma({ className, allowTouch, allowReducedMotion, demo, still, ...props }: InazumaProps): import('react').JSX.Element;
export declare const inazuma: import('./params').EffectDefinition<{
    readonly frequency: {
        readonly type: "range";
        readonly min: 0.1;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.35;
        readonly label: "頻度";
    };
    readonly intensity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "明るさ";
    };
    readonly branches: {
        readonly type: "range";
        readonly min: 0;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.5;
        readonly label: "枝分かれ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["primary", "secondary", "tertiary", "effect-ember", "on-surface"];
        readonly default: "primary";
        readonly label: "色";
    };
    readonly interaction: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "ポインタの近くに落ちる";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "swell";
        readonly label: "光の減衰";
    };
}>;

import { EffectProps } from './params';
export declare const yukiParams: {
    readonly density: {
        readonly type: "range";
        readonly min: 0.05;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.5;
        readonly label: "量";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.4;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "粒の大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 2.5;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "速さ";
    };
    readonly wind: {
        readonly type: "range";
        readonly min: -1;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.15;
        readonly label: "風";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "濃さ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["secondary", "primary", "tertiary", "on-surface-variant", "outline"];
        readonly default: "secondary";
        readonly label: "色（light は縁）";
    };
    readonly interaction: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "ポインタを避ける";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "current";
        readonly label: "ポインタの追従";
    };
};
export type YukiProps = EffectProps<typeof yukiParams>;
declare module '../themes/defineTheme' {
    interface ThemeEffects {
        yuki: YukiProps;
    }
}
/**
 * 雪 (Yuki): flakes of different sizes and speeds fall; around the pointer they drift aside as if blown.
 * particleField + pointerFollow. Decorative.
 */
export declare function Yuki({ className, allowTouch, allowReducedMotion, demo, still, ...props }: YukiProps): import('react').JSX.Element;
export declare const yuki: import('./params').EffectDefinition<{
    readonly density: {
        readonly type: "range";
        readonly min: 0.05;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.5;
        readonly label: "量";
    };
    readonly size: {
        readonly type: "range";
        readonly min: 0.4;
        readonly max: 2;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "粒の大きさ";
    };
    readonly speed: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 2.5;
        readonly step: 0.1;
        readonly default: 1;
        readonly label: "速さ";
    };
    readonly wind: {
        readonly type: "range";
        readonly min: -1;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.15;
        readonly label: "風";
    };
    readonly opacity: {
        readonly type: "range";
        readonly min: 0.2;
        readonly max: 1;
        readonly step: 0.05;
        readonly default: 0.6;
        readonly label: "濃さ";
    };
    readonly color: {
        readonly type: "role";
        readonly options: readonly ["secondary", "primary", "tertiary", "on-surface-variant", "outline"];
        readonly default: "secondary";
        readonly label: "色（light は縁）";
    };
    readonly interaction: {
        readonly type: "boolean";
        readonly default: true;
        readonly label: "ポインタを避ける";
    };
    readonly motion: {
        readonly type: "motion";
        readonly default: "current";
        readonly label: "ポインタの追従";
    };
}>;

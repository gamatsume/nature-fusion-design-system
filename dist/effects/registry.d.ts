import { ComponentType } from 'react';
import { ThemeEffectName } from '../themes/defineTheme';
import { EffectDefinition, ParamSchema } from './params';
import { Hanafubuki } from './Hanafubuki';
import { Hotaru } from './Hotaru';
import { Inazuma } from './Inazuma';
import { Kagerou } from './Kagerou';
import { Komorebi } from './Komorebi';
import { Noctiluca } from './Noctiluca';
import { Shigure } from './Shigure';
import { Yuki } from './Yuki';
/** Named effects. Every name in ThemeEffects needs an entry here. */
export declare const effects: {
    readonly noctiluca: typeof Noctiluca;
    readonly komorebi: typeof Komorebi;
    readonly inazuma: typeof Inazuma;
    readonly yuki: typeof Yuki;
    readonly shigure: typeof Shigure;
    readonly hotaru: typeof Hotaru;
    readonly hanafubuki: typeof Hanafubuki;
    readonly kagerou: typeof Kagerou;
};
/** Metadata of every named effect (params, presets), in display order. The playground lists these. */
export declare const effectCatalog: readonly [EffectDefinition<{
    readonly follow: {
        readonly type: "motion";
        readonly default: "current";
        readonly label: "光の追従";
    };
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
}>, EffectDefinition<{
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
}>, EffectDefinition<{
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
}>, EffectDefinition<{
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
}>, EffectDefinition<{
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
}>, EffectDefinition<{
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
}>, EffectDefinition<{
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
}>, EffectDefinition<{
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
}>];
/** Catalog entry by name, with a loose schema type (for generic UIs). */
export declare function getEffectDefinition(name: string): EffectDefinition<ParamSchema> | undefined;
/** Default effect of the current theme (from defineTheme({ effect, effectProps, effectModes })), or undefined (none, or not in this mode). */
export declare function useThemeEffect(): {
    name: ThemeEffectName;
    Component: ComponentType;
    props: object;
} | undefined;
/** Renders the current theme's default effect (nothing when the theme has none, or not in this mode). */
export declare function ThemeEffect(): import('react').JSX.Element | null;

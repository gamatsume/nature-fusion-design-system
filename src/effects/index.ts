// Entry: @nature-fusion/design-system/effects (Beta)
export { pointerFollow, usePointerFollow, POINTER_FOLLOW_OFF, motionOffQueries } from './pointerFollow';
export { isMotionPaused, subscribeMotionPaused } from '../components/MotionPreference/motionPause';
export type { MotionOffQuery } from '../components/MotionPreference/motionPause';
export type { PointerFollowOptions, PointerState } from './pointerFollow';
export { particleField, useParticleField, glowSprite } from './particleField';
export type { FieldState, ParticleField, ParticleFieldOptions } from './particleField';
export { pointerRipple } from './pointerRipple';
export type { PointerRippleOptions } from './pointerRipple';
export { ambientTimer } from './ambientTimer';
export { displacementField, useDisplacementField, shimmer } from './displacementField';
export type { DisplacementField, DisplacementFieldOptions } from './displacementField';
export type { AmbientTimer, AmbientTimerOptions } from './ambientTimer';
export { webglField, useWebglField } from './webglField';
export type { Rgb, WebglField, WebglFieldOptions, WebglFieldState, WebglFieldStatus } from './webglField';
export { saturate } from './color';
export { defineEffect, defineParams, paramDefaults, withDefaults, effectColorRoles, motionNames } from './params';
export type {
  BooleanParam,
  ContrastLayer,
  EffectBaseProps,
  EffectColorRole,
  EffectDefinition,
  EffectPreset,
  EffectProps,
  MotionParam,
  ParamSchema,
  ParamSpec,
  ParamValues,
  RangeParam,
  RoleParam,
} from './params';
export { Noctiluca, noctilucaParams } from './Noctiluca';
export { Komorebi, komorebiParams } from './Komorebi';
export { Inazuma, inazumaParams } from './Inazuma';
export { Yuki, yukiParams } from './Yuki';
export { Shigure, shigureParams } from './Shigure';
export { Hotaru, hotaruParams } from './Hotaru';
export { Hanafubuki, hanafubukiParams } from './Hanafubuki';
export { Kagerou, kagerouParams } from './Kagerou';
export { Shinkai } from './Shinkai';
export type { ShinkaiPattern, ShinkaiProps } from './Shinkai';
import { Shinkai as ShinkaiEffect, type ShinkaiPattern as ShinkaiPatternType, type ShinkaiProps as ShinkaiPropsType } from './Shinkai';
/** @deprecated Renamed to `Shinkai` (Unreleased, after 0.3.0). Removed in V2. */
export const DeepWater = ShinkaiEffect;
/** @deprecated Renamed to `ShinkaiProps`. Removed in V2. */
export type DeepWaterProps = ShinkaiPropsType;
/** @deprecated Renamed to `ShinkaiPattern`. Removed in V2. */
export type DeepWaterPattern = ShinkaiPatternType;
export type { NoctilucaProps } from './Noctiluca';
export type { KomorebiProps } from './Komorebi';
export type { InazumaProps } from './Inazuma';
export type { YukiProps } from './Yuki';
export type { ShigureProps } from './Shigure';
export type { HotaruProps } from './Hotaru';
export type { HanafubukiProps } from './Hanafubuki';
export type { KagerouProps } from './Kagerou';
export { effects, effectCatalog, getEffectDefinition, useThemeEffect, ThemeEffect } from './registry';

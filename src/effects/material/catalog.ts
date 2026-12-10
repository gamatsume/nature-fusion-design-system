import type { EffectColorRole } from '../params';
import { ASAMOYA_FOG, ASAMOYA_VEIL } from './Asamoya';
import { NIJIMI_HALO } from './Nijimi';

/** Effects that go on an image (Media `effect`). */
export type ImageEffectName = 'kiribare' | 'kumorigarasu' | 'togasumi' | 'kobo';
export const imageEffectNames = ['kiribare', 'kumorigarasu', 'togasumi', 'kobo'] as const satisfies readonly ImageEffectName[];

/** Names of the drift durations: --nf-motion-drift-{name}-duration. */
export const driftNames = ['s', 'm', 'l'] as const;
export type DriftName = (typeof driftNames)[number];

/** A layer of fog over text at its strongest: where it lies (over the text, or behind its strokes), color role and alpha per mode. */
export interface TextFogLayer {
  place: 'over' | 'behind';
  /** Role of the fog; 'text' = the text's own color; or a color variable per mode. */
  role: EffectColorRole | 'text' | { light: string; dark: string };
  alpha: { light: number; dark: number };
}

export interface MaterialEffectDefinition {
  /** Component name. */
  title: string;
  nameJa: string;
  /** What it goes on. */
  target: 'text' | 'image';
  description: string;
  /** Fog over text at its strongest (text effects): large text keeps 3:1 (check:effects). */
  textFog?: readonly TextFogLayer[];
}

/** The material effects: on text and images (not backgrounds; not in effectCatalog). */
export const materialEffectCatalog = [
  // text clearing once = Utakata play="once" (components)
  { title: 'Kiribare', nameJa: '霧晴れ', target: 'image', description: 'ぼかしと霧が晴れて形が戻る。一度だけ。' },
  {
    title: 'Asamoya',
    nameJa: '朝靄',
    target: 'text',
    description: '雲状の霧の帯が文字の上を流れる。',
    textFog: [{ place: 'over', role: ASAMOYA_VEIL, alpha: ASAMOYA_FOG }],
  },
  {
    title: 'Nijimi',
    nameJa: '滲み',
    target: 'text',
    description: '見出しの縁が光の向きに滲み、満ち引きする。',
    // two halos overlap behind the strokes at most
    textFog: [{ place: 'behind', role: 'text', alpha: { light: 2 * NIJIMI_HALO.light, dark: 2 * NIJIMI_HALO.dark } }],
  },
  { title: 'Kumorigarasu', nameJa: '曇り硝子', target: 'image', description: 'なぞった跡が晴れ、また曇る。' },
  { title: 'Togasumi', nameJa: '遠霞', target: 'image', description: '2枚の霞が逆向きに流れ、下は地に溶ける。' },
  { title: 'Kobo', nameJa: '光芒', target: 'image', description: '光の筋が揺れ、筋の中で塵が光る。' },
] as const satisfies readonly MaterialEffectDefinition[];

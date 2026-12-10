import type { Meta, StoryObj } from '@storybook/react-vite';
import { Media } from './Media';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const Scene = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="300" fill="var(--nf-color-surface-container-high-fill)" />
    <circle cx="290" cy="90" r="34" fill="var(--nf-color-primary-container-fill)" />
    <path d="M0 230q120-60 230-10t170-10v90H0z" fill="var(--nf-color-primary-fill)" />
  </svg>
);

const meta = {
  title: 'Components/Media',
  component: Media,
  args: { ratio: '4 / 3', caption: '丘と日の出', label: '丘と日の出の絵', children: <Scene /> },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Media>;
export default meta;

type Story = StoryObj<typeof meta>;
export const CaptionBelow: Story = {};
export const CaptionOverlay: Story = { args: { captionPlacement: 'overlay', rounded: true } };
export const Placeholder: Story = { args: { children: undefined, label: undefined, caption: '画像なし' } };
export const Wide: Story = { args: { ratio: '16 / 9' } };
export const Dark: Story = { globals: { mode: 'dark' } };
/** Material effects on the media (Effects/Material has all four). */
export const EffectTogasumi: Story = { args: { effect: 'togasumi' }, globals: { theme: 'mist' } };
export const EffectKobo: Story = { args: { effect: 'kobo' }, globals: { theme: 'mist', mode: 'dark' } };

/** Long caption below / over; no image; tall ratio; an image that does not load. */
export const Stress = stressStory({
  cases: () => [
    ...contentCases((t) => <Media ratio="4 / 3" caption={t} label={t}><Scene /></Media>, ['short', 'ja', 'jaWord', 'url']),
    { label: '重ねた説明・長い', render: () => <Media ratio="16 / 9" caption={S.ja} captionPlacement="overlay" label="丘の絵"><Scene /></Media> },
    { label: '画像なし', render: () => <Media ratio="4 / 3" caption={S.jaWord} /> },
    { label: '縦長 9 / 16', render: () => <Media ratio="9 / 16" caption="縦長" label="縦長の絵"><Scene /></Media> },
    { label: '読み込めない画像', render: () => <Media ratio="4 / 3" src="/stress-missing-image.avif" alt={S.ja} caption="読み込めない" /> },
  ],
});

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Hero } from './Hero';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/Hero',
  component: Hero,
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Nature Fusion',
    title: '大きく、静かな海へ',
    lead: 'Nature, fused into design',
    actions: (
      <>
        <Button>はじめる</Button>
        <Button variant="secondary">詳しく見る</Button>
      </>
    ),
  },
  argTypes: { variant: { control: 'inline-radio', options: [undefined, 'standard', 'ocean', 'split', 'mist'] } },
} satisfies Meta<typeof Hero>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Standard: Story = { args: { variant: 'standard' } };
export const Ocean: Story = { args: { variant: 'ocean' }, globals: { theme: 'ocean' } };
export const WithEffectSlot: Story = {
  args: {
    variant: 'ocean',
    effect: <div style={{ position: 'absolute', inset: 0, border: '2px dashed currentColor', opacity: 0.3 }} />,
  },
  globals: { theme: 'ocean' },
};
/** Demo picture for the split variant (Split and Stress). */
const media = (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="300" fill="var(--nf-color-surface-container-high-fill)" />
    <path d="M0 230q120-60 230-10t170-10v90H0z" fill="var(--nf-color-primary-fill)" />
  </svg>
);
export const Split: Story = { args: { variant: 'split', media } };
/** Mist: haze and rays over the background (none here: haze and light only), the title clears out of the fog. */
export const Mist: Story = { args: { variant: 'mist' }, globals: { theme: 'mist' } };
export const MistDark: Story = { args: { variant: 'mist' }, globals: { theme: 'mist', mode: 'dark' } };

/** Long eyebrow / title / lead / action; variant by arg. */
export const Stress = stressStory({
  args: { variant: 'standard' },
  argTypes: { variant: { name: 'variant', control: 'inline-radio', options: ['standard', 'ocean', 'split', 'mist', 'mist-words'] } },
  cases: (a) => contentCases((t) => (
    <Hero
      variant={a.variant as 'standard'}
      eyebrow={t}
      title={t}
      lead={t}
      actions={<Button>{orShort(t, 'はじめる')}</Button>}
      media={a.variant === 'split' ? media : undefined}
    />
  ), ['short', 'ja', 'jaWord', 'url']),
});
/** Mist, words only: no background, effect or media; the title, lead and actions clear one after another. */
export const MistWords: Story = { args: { variant: 'mist-words' }, globals: { theme: 'mist' } };

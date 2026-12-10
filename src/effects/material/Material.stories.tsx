import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../../components/Hero';
import { Media, type MediaEffect } from '../../components/Media';
import { Asamoya } from './Asamoya';
import { Nijimi } from './Nijimi';

/** A gray placeholder picture (bands of hills under a pale sky) in the theme's colors. */
const scene = (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="250" fill="var(--nf-color-scene-sky)" />
    <path d="M0 150q90-50 190-20t210-30v150H0z" fill="var(--nf-color-surface-container-high-fill)" />
    <path d="M0 190q120-40 230-10t170-10v80H0z" fill="var(--nf-color-on-surface-variant)" />
  </svg>
);

const big = { fontSize: 'var(--nf-typescale-display-md-size)', lineHeight: 'var(--nf-typescale-display-md-line-height)', fontWeight: 'var(--nf-typescale-display-md-weight)', margin: 0 };

const meta = {
  title: 'Effects/Material',
  component: Asamoya,
  parameters: { layout: 'padded' },
  globals: { theme: 'mist' },
  args: { children: 'Morning mist' },
} satisfies Meta<typeof Asamoya>;
export default meta;

type Story = StoryObj<typeof meta>;

// text that clears once: Utakata play="once" (Components/Utakata)
export const AsamoyaText: Story = { render: () => <p style={big}><Asamoya>Morning mist</Asamoya></p> };
export const NijimiText: Story = { render: () => <h1 style={big}><Nijimi>光が滲む</Nijimi></h1> };
export const NijimiDark: Story = { ...NijimiText, globals: { mode: 'dark' } };

const images: MediaEffect[] = ['kiribare', 'kumorigarasu', 'togasumi', 'kobo'];
export const ImageEffects: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--nf-space-m)', gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))' }}>
      {images.map((e) => (
        // kumorigarasu: decorative images only
        <Media key={e} ratio="16 / 10" effect={e} caption={e} {...(e === 'kumorigarasu' ? { decorative: true } : { label: `丘の絵（${e}）` })}>
          {scene}
        </Media>
      ))}
    </div>
  ),
};
export const ImageEffectsDark: Story = { ...ImageEffects, globals: { mode: 'dark' } };

export const HeroMist: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <Hero variant="mist" title="霧の中で、形が浮かぶ" lead="霞と光が流れ、題が霧から晴れる。" background={scene} />,
};
export const HeroMistNoImage: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <Hero variant="mist" title="霞と光だけ" lead="background なし。" />,
};
export const HeroMistDark: Story = { ...HeroMist, globals: { mode: 'dark' } };

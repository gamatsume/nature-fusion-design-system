import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';
import { Utakata } from '../Utakata';
import { Shinkai } from '../../effects/Shinkai';
import { BubblesIcon } from '../../icons';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
  args: {
    logo: <a href="#home">Nature Fusion</a>,
    description: 'Nature, fused into design',
    groups: [
      { title: 'サービス', links: [{ label: '制作', href: '#make' }, { label: '運用', href: '#run' }] },
      { title: '会社', links: [{ label: '会社概要', href: '#about' }, { label: '採用', href: '#jobs' }] },
      { title: 'サポート', links: [{ label: 'お問い合わせ', href: '#contact' }, { label: 'プライバシー', href: '#privacy' }] },
    ],
    copyright: '© 2026 Nature Fusion',
  },
  argTypes: { variant: { control: 'inline-radio', options: [undefined, 'standard', 'ocean'] } },
} satisfies Meta<typeof Footer>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Standard: Story = { args: { variant: 'standard' } };
export const Ocean: Story = { args: { variant: 'ocean' }, globals: { theme: 'ocean' } };

/** Long logo / description / links; 0 / 1 / 12 groups. */
export const Stress = stressStory({
  cases: () => [
    ...contentCases((t) => (
      <Footer
        variant="standard"
        logo={<a href="#home">{t}</a>}
        description={t}
        groups={[{ title: t, links: [{ label: t, href: '#a' }, { label: '運用', href: '#b' }] }]}
        copyright={`© 2026 ${t}`}
      />
    ), ['short', 'ja', 'jaWord', 'url']),
    ...countCases(
      (n) => (
        <Footer
          variant="standard"
          logo={<a href="#home">Nature Fusion</a>}
          groups={repeat(n, (i) => ({ title: `グループ ${i + 1}`, links: repeat(3, (j) => ({ label: `リンク ${j + 1}`, href: `#g${i}-${j}` })) }))}
        />
      ),
      [0, 1, 12],
    ),
  ],
});
export const Mist: Story = { args: { variant: 'mist' }, globals: { theme: 'mist' } };

/** ocean, layout="stage": the words sunk in the scene, the water (Shinkai melt) under the footer. */
export const OceanStage: Story = {
  args: {
    variant: 'ocean',
    layout: 'stage',
    logoVisibility: 'hidden',
    mark: [0, 1, 2].map((i) => <BubblesIcon key={i} size={24} />),
    credit: (
      <>
        Built with <a href="#home">Nature Fusion Design System</a>
      </>
    ),
    scene: <Utakata text="Into the deep" drive="rise" fit="width" />,
    effect: <Shinkai />,
  },
  globals: { theme: 'ocean' },
};
/** ocean, layout="stage", scenePlacement="floor": a long sentence flows at the very bottom, sinking and rising slowly. */
export const OceanStageFloor: Story = {
  args: {
    ...OceanStage.args,
    scene: (
      <Utakata
        text="Into the deep, where whales sing to the light far above"
        drive="rise"
        flow
        flowSpeed={0.35}
        tide
        tideDuration={22}
        drift={0.45}
        blur={0.12}
        style={{ fontSize: 'clamp(var(--nf-typescale-display-xl-size), 14vw, calc(var(--nf-typescale-display-xl-size) * 3.5))' }}
      />
    ),
    scenePlacement: 'floor',
  },
  globals: { theme: 'ocean' },
};
/** ocean, layout="stack" with linkHover="bubble". */
export const OceanBubble: Story = { args: { variant: 'ocean', linkHover: 'bubble' }, globals: { theme: 'ocean' } };
/** seabed: the outline of the seabed's terrain along the bottom (ocean, stack). With the bubbles. */
export const OceanSeabed: Story = { args: { variant: 'ocean', seabed: true, ambient: 'bubbles' }, globals: { theme: 'ocean' } };

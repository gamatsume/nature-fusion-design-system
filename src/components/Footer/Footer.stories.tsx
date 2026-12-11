import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';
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

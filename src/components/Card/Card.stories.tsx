import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

/** Demo picture: the 160×90 wave fills the slot; a plain w×h block (Stress) keeps its shape. */
const art = (w: number, h: number, wave: boolean) => (
  <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio={wave ? 'xMidYMid slice' : undefined} aria-hidden="true">
    <rect width={w} height={h} fill="var(--nf-color-primary-container-fill)" />
    {wave && <path d="M0 60q40-16 80 0t80 0v30H0z" fill="var(--nf-color-primary-fill)" opacity="0.5" />}
  </svg>
);
const media = art(160, 90, true);

const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: '海の色をトークンにする',
    href: '#card',
    meta: '2026.11.26',
    media,
    children: <p>深海から海面までの青を、パレットの組合せで表す。</p>,
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Card>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Linked: Story = {};
export const Static: Story = { args: { href: undefined } };
export const WithoutMedia: Story = { args: { media: undefined } };

/** Long title / meta / body; no image; a tall image. */
export const Stress = stressStory({
  cases: () => [
    ...contentCases((t) => <Card title={t} href="#card" meta={t} media={media}><p>{t}</p></Card>),
    { label: '画像なし', render: () => <Card title="海の色" meta="2026.11.26"><p>{S.ja}</p></Card> },
    {
      label: '縦長の画像',
      render: () => (
        <Card title="縦長" href="#card" media={art(90, 300, false)} />
      ),
    },
  ],
});

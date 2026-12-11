import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import waterPhoto from '../../../site/src/assets/images/footer/water.webp';
import whalePhoto from '../../../site/src/assets/images/home/h03-ocean-1456.webp';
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
  argTypes: { variant: { control: 'inline-radio', options: [undefined, 'standard', 'plain'] } },
  decorators: [(Story, ctx) => (ctx.parameters.grid ? <Story /> : <div style={{ maxWidth: 360 }}><Story /></div>)],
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

/** plain: no border, fill or shadow; grouped by spacing. */
export const Plain: Story = { args: { variant: 'plain' } };
export const PlainWithoutMedia: Story = { args: { variant: 'plain', media: undefined } };
export const PlainWithoutMeta: Story = { args: { variant: 'plain', meta: undefined } };
export const PlainStatic: Story = { args: { variant: 'plain', href: undefined } };

const items = [
  { title: '海の色をトークンにする', meta: '制作中', text: '深海から海面までの青を、パレットの組合せで表す。' },
  { title: 'クジラの青灰', meta: '2026', text: '補助の色を体色から取る。' },
  { title: '深さで影が変わる', meta: '2026', text: '高さと光から影を決める。' },
  { title: '苔の密度', meta: '2025', text: '小さな角と詰めた余白。' },
  { title: '波の周期', meta: '2025', text: 'swell と settle の時間。' },
  { title: '砂の粒', meta: '2024', text: '素材の面に細かな粒を重ねる。' },
];
/** Six plain cards in a grid: columns --nf-space-xs apart, rows --nf-size-card-plain-row-gap apart. */
export const PlainGrid: Story = {
  args: { variant: 'plain' },
  parameters: { grid: true },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
        columnGap: 'var(--nf-space-xs)',
        rowGap: 'var(--nf-size-card-plain-row-gap)',
        width: 'min(960px, 90vw)',
      }}
    >
      {items.map((it, i) => (
        <Card key={it.title} {...args} title={it.title} meta={it.meta} href={`#plain-${i + 1}`} media={args.media}>
          <p>{it.text}</p>
        </Card>
      ))}
    </div>
  ),
};
export const PlainGridWithoutMedia: Story = { ...PlainGrid, args: { variant: 'plain', media: undefined } };

/** Plain cards over photos (hover: the 12% state layer on the picture; check it on light and dark photos). */
const photos = [whalePhoto, waterPhoto];
export const PlainPhotoGrid: Story = {
  ...PlainGrid,
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
        columnGap: 'var(--nf-space-xs)',
        rowGap: 'var(--nf-size-card-plain-row-gap)',
        width: 'min(960px, 90vw)',
      }}
    >
      {items.map((it, i) => (
        <Card key={it.title} {...args} title={it.title} meta={it.meta} href={`#photo-${i + 1}`} media={<img src={photos[i % photos.length]} alt="" />}>
          <p>{it.text}</p>
        </Card>
      ))}
    </div>
  ),
};

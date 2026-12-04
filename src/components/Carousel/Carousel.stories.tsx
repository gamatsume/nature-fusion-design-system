import type { Meta, StoryObj } from '@storybook/react-vite';
import { Carousel } from './Carousel';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const slide = (n: number) => (
  <div
    style={{
      display: 'grid', placeItems: 'center', aspectRatio: '16 / 9',
      background: `linear-gradient(160deg, var(--nf-color-primary-container-fill), var(--nf-color-surface-container-fill))`,
      color: 'var(--nf-color-primary-container-on-fill)', fontSize: 'var(--nf-typescale-title-lg-size)',
    }}
  >
    スライド {n}
  </div>
);

const meta = {
  title: 'Components/Carousel',
  component: Carousel,
  args: { label: '注目の事例', children: [slide(1), slide(2), slide(3), slide(4)] },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
} satisfies Meta<typeof Carousel>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const StartAtThird: Story = { args: { defaultIndex: 2 } };

/** slides (1 / 4 / 100) and index by arg; long names; a tall slide. */
export const Stress = stressStory({
  args: { slides: 4, index: 0 },
  argTypes: {
    slides: { name: '枚数', control: 'inline-radio', options: [1, 4, 100] },
    index: { name: '最初の位置', control: 'number' },
  },
  cases: (a) => {
    const n = Number(a.slides);
    const index = Math.min(Number(a.index) || 0, n - 1);
    return [
      { label: `${n}枚`, render: () => <Carousel key={`${n}-${index}`} label="注目の事例" defaultIndex={index}>{repeat(n, (i) => slide(i + 1))}</Carousel> },
      { label: '長い名前', render: () => <Carousel label={S.ja} prevLabel={S.ja} nextLabel={S.jaWord}>{[slide(1), slide(2)]}</Carousel> },
      {
        label: '縦長のスライド',
        render: () => (
          <Carousel label="縦長">
            {[<div key="t" style={{ height: 600, background: 'var(--nf-color-primary-container-fill)' }}>縦長</div>, slide(2)]}
          </Carousel>
        ),
      },
    ];
  },
});

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Carousel } from './Carousel';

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

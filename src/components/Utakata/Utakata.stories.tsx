import type { Meta, StoryObj } from '@storybook/react-vite';
import { Utakata } from './Utakata';

const big = {
  margin: 0,
  fontSize: 'var(--nf-typescale-display-xl-size)',
  lineHeight: 'var(--nf-typescale-display-xl-line-height)',
  fontWeight: 'var(--nf-font-weight-bold)',
};

const meta = {
  title: 'Components/Utakata',
  component: Utakata,
  args: { text: 'Whales sing across the cold sea, and the song stays after they dive.' },
  render: (args) => (
    <div>
      <div style={{ height: '100vh' }}>下へスクロール</div>
      <Utakata {...args} style={big} />
      <div style={{ height: '120vh' }} />
    </div>
  ),
} satisfies Meta<typeof Utakata>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Japanese: Story = { args: { text: '冷たい海でクジラが歌い、潜ったあとも歌が残る。' } };
export const Stays: Story = { args: { vanish: false } };
/** Not tied to scrolling: clears once when it comes into view, character by character, and stays. */
export const Once: Story = {
  args: { text: '霧が晴れて、輪郭が戻る', play: 'once' },
  render: (args) => <Utakata {...args} style={big} />,
  globals: { theme: 'mist' },
};
export const OnceLatin: Story = { ...Once, args: { text: 'Shapes return out of the morning mist', play: 'once' } };

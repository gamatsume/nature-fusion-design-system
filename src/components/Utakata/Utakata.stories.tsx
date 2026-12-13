import { useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRiseOnView } from '../../motion';
import { Utakata, type UtakataProps } from './Utakata';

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

/** drive="rise": the light (--nf-rise) rises once when the sentence is 60% in view, and melts back while out of view. */
function RiseScene(args: UtakataProps) {
  const ref = useRef<HTMLDivElement>(null);
  useRiseOnView(ref);
  return (
    <div>
      <div style={{ height: '100vh' }}>下へスクロール</div>
      <div ref={ref} style={{ paddingBlock: 'var(--nf-space-3xl)' }}>
        <Utakata {...args} style={big} />
      </div>
      <div style={{ height: '120vh' }} />
    </div>
  );
}

export const Rise: Story = { args: { text: 'Into the deep', drive: 'rise' }, render: (args) => <RiseScene {...args} /> };
export const RiseJapanese: Story = {
  args: { text: '冷たい海でクジラが歌い、潜ったあとも歌が残る。', drive: 'rise' },
  render: (args) => <RiseScene {...args} />,
};
/** tide: once formed, the words keep melting and forming again (paused while out of view). */
export const RiseTide: Story = { args: { text: 'Into the deep', drive: 'rise', tide: true }, render: (args) => <RiseScene {...args} /> };
/** flow + tide: the sentence flows sideways without end and keeps melting and forming again. */
export const RiseFlow: Story = {
  args: { text: 'Into the deep, where whales sing to the light far above', drive: 'rise', flow: true, tide: true },
  render: (args) => <RiseScene {...args} />,
};
/** fit="width": one line as wide as Utakata from 768px; below, the words wrap. */
export const FitWidth: Story = {
  args: { text: 'Into the deep', drive: 'rise', fit: 'width' },
  render: (args) => <RiseScene {...args} />,
};

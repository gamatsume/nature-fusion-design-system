import type { Meta, StoryObj } from '@storybook/react-vite';
import { Reveal, useReveal } from './Reveal';

const box = { padding: 24, marginBottom: 16, borderRadius: 12, background: 'var(--nf-color-surface-container-fill)' };

const meta = {
  title: 'Components/Reveal',
  component: Reveal,
  args: { children: '現れる' },
} satisfies Meta<typeof Reveal>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Single: Story = { render: (args) => <Reveal {...args} style={box} /> };
export const Scrolling: Story = {
  render: function Render() {
    const ref = useReveal<HTMLDivElement>();
    return (
      <div ref={ref}>
        <div style={{ height: '120vh' }}>下へスクロール</div>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="nf-reveal" style={box}>
            {i + 1}
          </div>
        ))}
      </div>
    );
  },
};

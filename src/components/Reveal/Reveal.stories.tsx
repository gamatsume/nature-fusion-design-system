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

/** Time lag by Theme: 1 step = shimmer ÷ 3 (Moss shortest, Ocean longest). Scroll down to play. */
export const Stagger: Story = {
  render: () => (
    <div>
      <div style={{ height: '120vh' }}>下へスクロール</div>
      {([undefined, 'moss', 'ocean'] as const).map((theme) => (
        <div key={theme ?? 'base'} data-theme={theme} style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginBottom: 32 }}>
          {Array.from({ length: 5 }, (_, i) => (
            <Reveal key={i} stagger={i} style={box}>
              {theme ?? 'base'} {i}
            </Reveal>
          ))}
        </div>
      ))}
    </div>
  ),
};

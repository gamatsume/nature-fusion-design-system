import type { Meta, StoryObj } from '@storybook/react-vite';
import { DepthSection } from '../DepthSection';
import { DepthGauge } from './DepthGauge';

const items = [
  { id: 'epi', label: '表層', depth: 100 },
  { id: 'meso', label: '中深層', depth: 400 },
  { id: 'bathy', label: '深層', depth: 1000 },
];

const meta = {
  title: 'Ocean/DepthGauge',
  component: DepthGauge,
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'ocean' },
  args: { items },
} satisfies Meta<typeof DepthGauge>;
export default meta;

type Story = StoryObj<typeof meta>;
/** In the flow: one row. */
export const Inline: Story = { args: { floating: false } };
/** Fixed to the screen over the bands it lists (pc: the right edge; below pc: the bottom edge). */
export const Floating: Story = {
  render: (args) => (
    <>
      <DepthGauge {...args} />
      {items.map((b, i) => (
        <DepthSection key={b.id} id={b.id} label={b.label} depth={b.depth} to={items[i + 1]?.depth}>
          <div className="nf-container">
            <h2>{b.label}</h2>
          </div>
        </DepthSection>
      ))}
    </>
  ),
};

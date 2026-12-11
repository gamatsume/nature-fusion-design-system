import type { Meta, StoryObj } from '@storybook/react-vite';
import { DepthSection } from './DepthSection';

const meta = {
  title: 'Ocean/DepthSection',
  component: DepthSection,
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'ocean' },
  args: {
    id: 'epi',
    depth: 100,
    to: 400,
    label: '表層',
    children: (
      <div className="nf-container">
        <h2>数字で見る、28年の観測。</h2>
      </div>
    ),
  },
} satisfies Meta<typeof DepthSection>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
/** The deep bands one after another: each darker than the last. */
export const Dive: Story = {
  render: () => (
    <>
      {[
        { id: 'epi', label: '表層', depth: 100, to: 400 },
        { id: 'meso', label: '中深層', depth: 400, to: 1000 },
        { id: 'bathy', label: '深層', depth: 1000 },
      ].map((b) => (
        <DepthSection key={b.id} {...b}>
          <div className="nf-container">
            <h2>{b.label}</h2>
          </div>
        </DepthSection>
      ))}
    </>
  ),
};
/** size="content": a band with little in it, as tall as its content (the zone's space above and below stays). */
export const SizeContent: Story = { args: { size: 'content' } };

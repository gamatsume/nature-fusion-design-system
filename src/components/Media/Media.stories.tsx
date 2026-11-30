import type { Meta, StoryObj } from '@storybook/react-vite';
import { Media } from './Media';

const Scene = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="300" fill="var(--nf-color-surface-container-high-fill)" />
    <circle cx="290" cy="90" r="34" fill="var(--nf-color-primary-container-fill)" />
    <path d="M0 230q120-60 230-10t170-10v90H0z" fill="var(--nf-color-primary-fill)" />
  </svg>
);

const meta = {
  title: 'Components/Media',
  component: Media,
  args: { ratio: '4 / 3', caption: '丘と日の出', label: '丘と日の出の絵', children: <Scene /> },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Media>;
export default meta;

type Story = StoryObj<typeof meta>;
export const CaptionBelow: Story = {};
export const CaptionOverlay: Story = { args: { captionPlacement: 'overlay', rounded: true } };
export const Placeholder: Story = { args: { children: undefined, label: undefined, caption: '画像なし' } };
export const Wide: Story = { args: { ratio: '16 / 9' } };
export const Dark: Story = { globals: { mode: 'dark' } };

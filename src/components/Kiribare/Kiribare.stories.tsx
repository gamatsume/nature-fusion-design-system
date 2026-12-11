import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kiribare } from './Kiribare';

const big = {
  margin: 0,
  fontSize: 'var(--nf-typescale-display-xl-size)',
  lineHeight: 'var(--nf-typescale-display-xl-line-height)',
  fontWeight: 'var(--nf-font-weight-bold)',
};

/** Clears once when it comes into view, character by character, and stays. */
const meta = {
  title: 'Components/Kiribare',
  component: Kiribare,
  globals: { theme: 'mist' },
  args: { text: '霧が晴れて、輪郭が戻る' },
  render: (args) => <Kiribare {...args} style={big} />,
} satisfies Meta<typeof Kiribare>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Latin: Story = { args: { text: 'Shapes return out of the morning mist' } };
export const Dark: Story = { globals: { theme: 'mist', mode: 'dark' } };

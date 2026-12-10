import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from './Stack';

const block = (label: string) => (
  <div style={{ padding: 'var(--nf-space-component-m)', background: 'var(--nf-color-surface-container-fill)', borderRadius: 'var(--nf-shape-control)' }}>{label}</div>
);

const meta = {
  title: 'Components/Stack',
  component: Stack,
  args: { gap: 'group', children: <>{block('苔')}{block('石')}{block('水')}</> },
} satisfies Meta<typeof Stack>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tight: Story = { args: { gap: 'tight' } };
export const Lead: Story = { args: { gap: 'lead' } };
export const SectionGap: Story = { args: { gap: 'section' } };
export const List: Story = { args: { as: 'ul', children: <>{['苔', '石', '水'].map((t) => <li key={t}>{block(t)}</li>)}</> } };
export const Nested: Story = {
  args: {
    gap: 'section',
    children: (
      <>
        <Stack gap="tight">{block('見出し')}{block('中身')}</Stack>
        <Stack gap="tight">{block('見出し')}{block('中身')}</Stack>
      </>
    ),
  },
};
export const Ocean: Story = { globals: { theme: 'ocean' } };
export const Moss: Story = { globals: { theme: 'moss' } };

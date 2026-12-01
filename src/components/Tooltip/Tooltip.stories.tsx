import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { CopyIcon, DownloadIcon, EditIcon, TrashIcon } from '../../icons';
import { Tooltip, TooltipGroup } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: { content: 'コピー', children: <Button variant="secondary" aria-label="コピー"><CopyIcon /></Button> },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const Sides: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-space-component-xl)', padding: 'var(--nf-space-3xl)' }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip key={side} side={side} content={side} defaultOpen>
          <Button variant="secondary">{side}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};
const toolbar = (
  <TooltipGroup>
    <div style={{ display: 'flex', gap: 'var(--nf-space-component-xs)' }}>
      <Tooltip content="編集"><Button variant="secondary" size="s" aria-label="編集"><EditIcon /></Button></Tooltip>
      <Tooltip content="コピー"><Button variant="secondary" size="s" aria-label="コピー"><CopyIcon /></Button></Tooltip>
      <Tooltip content="CSV で保存"><Button variant="secondary" size="s" aria-label="CSV で保存"><DownloadIcon /></Button></Tooltip>
      <Tooltip content="削除"><Button variant="secondary" size="s" aria-label="削除"><TrashIcon /></Button></Tooltip>
    </div>
  </TooltipGroup>
);
export const Group: Story = { render: () => toolbar };
export const Moss: Story = { render: () => toolbar, globals: { theme: 'moss' } };
export const MossDark: Story = { render: () => toolbar, globals: { theme: 'moss', mode: 'dark' } };

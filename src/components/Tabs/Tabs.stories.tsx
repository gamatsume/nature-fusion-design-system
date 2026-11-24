import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: {
    'aria-label': '商品情報',
    items: [
      { value: 'overview', label: '概要', content: '商品の概要。' },
      { value: 'spec', label: '仕様', content: 'サイズ・重量。' },
      { value: 'review', label: 'レビュー', content: 'レビュー一覧。' },
      { value: 'faq', label: 'FAQ', content: '', disabled: true },
    ],
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};

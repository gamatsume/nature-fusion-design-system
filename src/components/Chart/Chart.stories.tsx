import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart } from './BarChart';
import { Sparkline } from './Sparkline';

const daily = Array.from({ length: 14 }, (_, i) => ({ label: `11/${i + 17}`, value: [3, 2, 3, 1, 0, 3, 2, 3, 3, 1, 2, 3, 2, 3][i], secondary: 3 }));
const monthly = [
  { label: '9月', value: 18, secondary: 24 },
  { label: '10月', value: 22, secondary: 27 },
  { label: '11月', value: 25, secondary: 28 },
];

const meta = {
  title: 'Dashboard/BarChart',
  component: BarChart,
  globals: { theme: 'moss' },
  args: { data: daily, label: '日ごとの達成（直近14日）', showLabel: true, max: 3 },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof BarChart>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Vertical: Story = {};
export const Horizontal: Story = { args: { data: monthly, orientation: 'horizontal', label: '月ごとの達成日数', max: 30, format: (v) => `${v}日` } };
export const Spark: Story = {
  render: () => <Sparkline values={[62.4, 62.1, 61.9, 62.3, 61.8, 61.5, 61.6]} label="体重（7日）" area />,
};

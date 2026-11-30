import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stat, StatGroup } from './Stat';

const meta = {
  title: 'Dashboard/Stat',
  component: Stat,
  globals: { theme: 'moss' },
  args: { label: '達成率', value: '86', unit: '%', meter: 0.86, note: '先月 +4' },
  decorators: [(Story) => <StatGroup><Story /></StatGroup>],
} satisfies Meta<typeof Stat>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Small: Story = { args: { size: 's', note: undefined } };
export const Group: Story = {
  render: () => (
    <>
      <Stat label="達成率" value="86" unit="%" meter={0.86} />
      <Stat label="連続" value="12" unit="日" />
      <Stat label="今月" value="25" unit="/ 30日" />
    </>
  ),
};

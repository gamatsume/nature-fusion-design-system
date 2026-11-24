import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio, RadioGroup } from './Radio';

const meta = { title: 'Components/RadioGroup', component: RadioGroup, args: { label: '配送方法', defaultValue: 'standard' } } satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="standard">通常配送</Radio>
      <Radio value="express">お急ぎ便</Radio>
      <Radio value="pickup" disabled>店舗受け取り</Radio>
    </RadioGroup>
  ),
};

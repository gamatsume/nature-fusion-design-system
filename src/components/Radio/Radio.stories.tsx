import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio, RadioGroup } from './Radio';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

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

/** Long group label and options; 0 / 1 / 100 options. */
export const Stress = stressStory({
  states: ['default', 'disabled'],
  cases: (a) => {
    const disabled = a.__state === 'disabled';
    return [
      ...contentCases((t) => (
        <RadioGroup label={t} defaultValue="a" disabled={disabled}>
          <Radio value="a">{t}</Radio>
          <Radio value="b">通常配送</Radio>
        </RadioGroup>
      )),
      ...countCases((n) => <RadioGroup label="選ぶ" disabled={disabled}>{repeat(n, (i) => <Radio key={i} value={`v${i}`}>選択肢 {i + 1}</Radio>)}</RadioGroup>),
    ];
  },
});

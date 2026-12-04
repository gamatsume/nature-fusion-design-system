import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Button' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['s', 'm'] },
  },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Disabled: Story = { args: { disabled: true } };

/** Long labels in both sizes. */
export const Stress = stressStory({
  states: ['default', 'disabled'],
  cases: (a) => contentCases((t) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button disabled={a.__state === 'disabled'}>{t}</Button>
      <Button size="s" variant="secondary" disabled={a.__state === 'disabled'}>{t}</Button>
    </div>
  )),
});

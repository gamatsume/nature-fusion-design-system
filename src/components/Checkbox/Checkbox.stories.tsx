import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = { title: 'Components/Checkbox', component: Checkbox, args: { children: '利用規約に同意する' } } satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = { args: { indeterminate: true, children: 'すべて選択' } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };
export const WithDescription: Story = { args: { children: 'お知らせを受け取る', description: '月に1回、メールで届く。' } };
export const Error: Story = { args: { children: '利用規約に同意する', required: true, error: '同意すると送信できる' } };

/** Long label / description / error. */
export const Stress = stressStory({
  states: ['default', 'error', 'disabled'],
  cases: (a) => contentCases((t) => (
    <Checkbox disabled={a.__state === 'disabled'} description={t} error={a.__state === 'error' ? t : undefined} required={a.__state === 'error'}>
      {t}
    </Checkbox>
  )),
});

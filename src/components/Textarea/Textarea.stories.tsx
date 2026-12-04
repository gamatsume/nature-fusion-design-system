import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { label: 'メモ', placeholder: '気づいたこと' },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDescription: Story = { args: { description: '公開されない', required: true } };
export const Count: Story = { args: { showCount: true, maxLength: 140, defaultValue: '朝の水やりのあと、北側の苔が少し色づいた。' } };
export const AutoResize: Story = { args: { autoResize: true, rows: 2, maxRows: 6, description: '6行まで伸びる' } };
export const Error: Story = { args: { error: 'メモを入力してください', required: true } };
export const Disabled: Story = { args: { disabled: true, defaultValue: '編集できない記録' } };
export const Moss: Story = { args: { showCount: true, maxLength: 140, autoResize: true, rows: 2 }, globals: { theme: 'moss' } };
export const MossDark: Story = { args: { showCount: true, maxLength: 140, error: '140文字以内で入力してください' }, globals: { theme: 'moss', mode: 'dark' } };

/** Long label / description / value / error, with count and auto resize. */
export const Stress = stressStory({
  states: ['default', 'error', 'disabled'],
  cases: (a) => contentCases((t) => (
    <Textarea
      label={t}
      description={t}
      defaultValue={t.repeat(3)}
      showCount
      maxLength={140}
      autoResize
      rows={2}
      maxRows={6}
      disabled={a.__state === 'disabled'}
      error={a.__state === 'error' ? t : undefined}
    />
  )),
});

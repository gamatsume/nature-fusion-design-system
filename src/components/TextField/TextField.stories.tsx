import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = { title: 'Components/TextField', component: TextField, args: { label: '氏名', placeholder: '山田 太郎' } } satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithDescription: Story = { args: { label: 'メールアドレス', type: 'email', description: '確認メールを送信します', required: true } };
export const Error: Story = { args: { error: '氏名を入力してください', required: true } };
export const Disabled: Story = { args: { disabled: true, defaultValue: '山田 太郎' } };

/** Long label / description / placeholder / value / error. */
export const Stress = stressStory({
  states: ['default', 'error', 'disabled'],
  cases: (a) => contentCases((t) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <TextField label={t} description={t} defaultValue={t} disabled={a.__state === 'disabled'} error={a.__state === 'error' ? t : undefined} required={a.__state === 'error'} />
      <TextField label="空の欄" placeholder={t} disabled={a.__state === 'disabled'} />
    </div>
  )),
});

import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';

const meta = { title: 'Components/TextField', component: TextField, args: { label: '氏名', placeholder: '山田 太郎' } } satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithDescription: Story = { args: { label: 'メールアドレス', type: 'email', description: '確認メールを送信します', required: true } };
export const Error: Story = { args: { error: '氏名を入力してください', required: true } };
export const Disabled: Story = { args: { disabled: true, defaultValue: '山田 太郎' } };

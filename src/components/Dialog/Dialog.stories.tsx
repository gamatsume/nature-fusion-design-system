import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Dialog, DialogClose } from './Dialog';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: { trigger: <Button>開く</Button>, title: '予約を確定しますか？', description: '確定後の変更は手数料がかかる。' },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithActions: Story = {
  args: {
    footer: (
      <>
        <DialogClose render={<Button variant="secondary" />}>キャンセル</DialogClose>
        <DialogClose render={<Button />}>確定する</DialogClose>
      </>
    ),
  },
};

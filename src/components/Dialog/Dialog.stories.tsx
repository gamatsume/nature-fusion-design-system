import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { ConfirmDialog } from './ConfirmDialog';
import { Dialog, DialogClose } from './Dialog';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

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
export const SizeS: Story = { args: { size: 's' } };
export const SizeL: Story = { args: { size: 'l', children: '表・長い入力欄など、幅の要る本文。' } };
export const Full: Story = { args: { size: 'full', children: '画面全体を使う入力。' } };

export const Confirm: Story = {
  render: () => (
    <ConfirmDialog
      trigger={<Button variant="secondary">削除</Button>}
      title="3件の記録を削除しますか？"
      description="削除した記録は元に戻せない。"
      confirmLabel="削除する"
    />
  ),
};
export const ConfirmDefaultTone: Story = {
  render: () => (
    <ConfirmDialog
      trigger={<Button>公開</Button>}
      tone="default"
      title="ノートを公開しますか？"
      description="リンクを知っている人が見られる。"
      confirmLabel="公開する"
    />
  ),
};

const mossConfirm = (
  <ConfirmDialog
    trigger={<Button size="s" variant="secondary">記録を削除</Button>}
    title="今日の記録を削除しますか？"
    description="削除した記録は元に戻せない。"
    confirmLabel="削除する"
  />
);
export const Moss: Story = { args: { size: 's', trigger: <Button size="s">メモ</Button>, title: '今日のメモ', description: '習慣：朝の散歩', children: '苔の観察ノートに 3件。' }, globals: { theme: 'moss' } };
export const MossDark: Story = { ...Moss, globals: { theme: 'moss', mode: 'dark' } };
export const MossConfirm: Story = { render: () => mossConfirm, globals: { theme: 'moss' } };
export const MossConfirmDark: Story = { render: () => mossConfirm, globals: { theme: 'moss', mode: 'dark' } };

/** One open dialog: size, content and body lines (0 / 1 / 100) by arg. */
export const Stress = stressStory({
  args: { size: 'm', content: 'ja', lines: 1 },
  argTypes: {
    size: { name: 'size', control: 'inline-radio', options: ['s', 'm', 'l', 'full'] },
    content: { name: '内容', control: 'inline-radio', options: ['short', 'ja', 'jaWord', 'url', 'id'] },
    lines: { name: '本文の行', control: 'inline-radio', options: [0, 1, 100] },
  },
  render: (a) => {
    const t = S[a.content as StressContent];
    return (
      <Dialog
        key={`${a.size}-${a.content}-${a.lines}`}
        defaultOpen
        size={a.size as 's'}
        trigger={<Button>開く</Button>}
        title={t}
        description={t}
        footer={
          <>
            <DialogClose render={<Button variant="secondary" />}>{orShort(t, 'キャンセル')}</DialogClose>
            <DialogClose render={<Button />}>確定する</DialogClose>
          </>
        }
      >
        {repeat(Number(a.lines), (i) => <p key={i}>{i === 0 ? t : `${i + 1}行目`}</p>)}
      </Dialog>
    );
  },
});

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo } from 'react';
import { Button } from '../Button';
import { ToastProvider, createToaster, useToast, type ToastOptions } from './Toast';

const samples: ToastOptions[] = [
  { tone: 'info', title: '新しいコメント 2件', description: '「スナゴケの増やし方」に。' },
  { tone: 'success', title: 'リンクをコピーした' },
  { tone: 'warning', title: '下書きは端末にだけある', description: '通信が戻ったら送る。' },
  { tone: 'error', title: '送れなかった', description: '通信が切れた。', live: 'alert', action: { label: '再試行', onClick: () => {} } },
];

function Demo({ open, limit }: { open: ToastOptions[]; limit?: number }) {
  const toaster = useMemo(createToaster, []);
  return (
    <ToastProvider toaster={toaster} limit={limit}>
      <Inner open={open} />
    </ToastProvider>
  );
}

function Inner({ open }: { open: ToastOptions[] }) {
  const toast = useToast();
  useEffect(() => {
    open.forEach((o) => toast({ ...o, timeout: o.action ? undefined : 0 }));
    return () => toast.close();
  }, [open, toast]);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {samples.map((s) => (
        <Button key={s.tone} variant="secondary" size="s" onClick={() => toast(s)}>
          {s.tone}
        </Button>
      ))}
      <Button
        variant="secondary"
        size="s"
        onClick={() =>
          toast({ tone: 'success', title: '水やりを記録した', action: { label: '取り消す', onClick: () => toast({ title: '記録を取り消した' }) } })
        }
      >
        取り消しつき
      </Button>
      <Button
        variant="secondary"
        size="s"
        onClick={() => {
          toast({ id: 'replace', tone: 'success', title: '記録した', action: { label: '取り消す', onClick: () => {} } });
          setTimeout(() => toast({ id: 'replace', title: '記録を取り消した' }), 800);
        }}
      >
        同じ id で置き換え
      </Button>
    </div>
  );
}

const meta = {
  title: 'Components/Toast',
  component: Demo,
  args: { open: [samples[1]] },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tones: Story = { args: { open: samples.map((s) => ({ ...s, action: undefined })), limit: 4 } };
export const WithAction: Story = { args: { open: [samples[3]] } };
export const Queue: Story = { args: { open: samples } };
export const Moss: Story = { args: { open: [{ tone: 'success', title: 'スナゴケの水やりを記録した', action: { label: '取り消す', onClick: () => {} } }] }, globals: { theme: 'moss' } };
export const Ocean: Story = { globals: { theme: 'ocean' } };
export const Dark: Story = { args: { open: samples.map((s) => ({ ...s, action: undefined })), limit: 4 }, globals: { mode: 'dark' } };
export const MossDark: Story = { args: { open: samples.map((s) => ({ ...s, action: undefined })), limit: 4 }, globals: { theme: 'moss', mode: 'dark' } };

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Alert } from './Alert';
import { ErrorSummary } from './ErrorSummary';
import { ToneAction } from './ToneAction';
import { Button } from '../Button';
import { Link } from '../Link';
import { TextField } from '../TextField';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  args: { title: '同期できなかった', children: '通信が切れた。記録は端末に残っている。' },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = { args: { tone: 'info', title: '明日は点検日', children: '9時〜10時は記録できない。' } };
export const Success: Story = { args: { tone: 'success', title: '保存した', children: undefined, live: 'status' } };
export const Warning: Story = { args: { tone: 'warning', title: '残り3日', children: '期限の前に提出する。' } };
export const Error: Story = { args: { tone: 'error', action: <ToneAction>再試行</ToneAction> } };
export const BodyOnly: Story = { args: { tone: 'info', title: undefined, children: <>使い方は <Link href="#">ガイド</Link> へ。</> } };

const tones = (
  <div style={{ display: 'grid', gap: 'var(--nf-space-component-m)', maxWidth: 480 }}>
    <Alert tone="info" title="明日は点検日">9時〜10時は記録できない。</Alert>
    <Alert tone="success" title="保存した" />
    <Alert tone="warning" title="残り3日">期限の前に提出する。</Alert>
    <Alert tone="error" title="同期できなかった" action={<ToneAction>再試行</ToneAction>}>通信が切れた。</Alert>
  </div>
);
export const AllTones: Story = { render: () => tones };
export const AllTonesDark: Story = { render: () => tones, globals: { mode: 'dark' } };
export const Moss: Story = { render: () => tones, globals: { theme: 'moss' } };
export const MossDark: Story = { render: () => tones, globals: { theme: 'moss', mode: 'dark' } };

function SummaryDemo() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-space-component-l)', maxWidth: 400 }}>
      {count > 0 && (
        <ErrorSummary focusKey={count} errors={[{ id: 'story-name', message: '氏名を入力する' }]} />
      )}
      <TextField id="story-name" label="氏名" error={count > 0 ? '氏名を入力する' : undefined} />
      <Button onClick={() => setCount((c) => c + 1)}>送信</Button>
    </div>
  );
}
export const ErrorSummaryStory: Story = { name: 'ErrorSummary', render: () => <SummaryDemo /> };

/** Long title / body / action; ErrorSummary with 1 / 100 errors. */
export const Stress = stressStory({
  states: ['default', 'error'],
  cases: (a) => {
    const tone = a.__state === 'error' ? 'error' : 'info';
    return [
      ...contentCases((t) => <Alert tone={tone} title={t} action={<ToneAction>{orShort(t, '再試行')}</ToneAction>}>{t}</Alert>),
      ...countCases(
        (n, w) => <ErrorSummary autoFocus={false} errors={repeat(n, (i) => ({ id: `stress-${w}-${i}`, message: i === 0 ? S.ja : `項目 ${i + 1} を入力する` }))} />,
        [1, 100],
      ),
    ];
  },
});

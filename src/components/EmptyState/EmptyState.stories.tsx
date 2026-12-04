import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import { Button } from '../Button';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Dashboard/EmptyState',
  component: EmptyState,
  globals: { theme: 'moss' },
  args: { children: '予定なし' },
} satisfies Meta<typeof EmptyState>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Inline: Story = {};
export const Block: Story = { args: { size: 'block', description: '今週の予定はまだない。', action: <Button variant="secondary">予定を見る</Button> } };
export const LoadError: Story = { args: { tone: 'error', children: '読み込めなかった', onRetry: () => {} } };
export const LoadErrorBlock: Story = {
  args: { tone: 'error', size: 'block', children: '読み込めなかった', description: '通信を確かめて、もう一度読み込む。', onRetry: () => {} },
};
export const LoadErrorDark: Story = { ...LoadErrorBlock, globals: { theme: 'moss', mode: 'dark' } };

/** Long message / description / action, inline and block. */
export const Stress = stressStory({
  states: ['default', 'error'],
  cases: (a) => {
    const error = a.__state === 'error';
    const retry = error ? () => {} : undefined;
    return contentCases((t) => (
      <div style={{ display: 'grid', gap: 8 }}>
        <EmptyState tone={error ? 'error' : 'neutral'} onRetry={retry}>{t}</EmptyState>
        <EmptyState size="block" tone={error ? 'error' : 'neutral'} description={t} onRetry={retry} action={error ? undefined : <Button variant="secondary">{orShort(t, '予定を見る')}</Button>}>
          {t}
        </EmptyState>
      </div>
    ));
  },
});

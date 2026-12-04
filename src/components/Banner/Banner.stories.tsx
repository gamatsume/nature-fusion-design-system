import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner } from './Banner';
import { Link } from '../Link';
import { ToneAction } from '../Alert/ToneAction';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/Banner',
  component: Banner,
  parameters: { layout: 'fullscreen' },
  args: { tone: 'info', title: '点検', children: '12月3日 9時〜10時は記録できない。' },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};
export const Success: Story = { args: { tone: 'success', title: undefined, children: '新しい版に更新した。' } };
export const Warning: Story = { args: { tone: 'warning', title: '容量', children: '保存の容量が残り10%。', action: <Link href="#">整理する</Link> } };
export const Error: Story = { args: { tone: 'error', title: '同期の停止', children: 'サーバーにつながらない。記録は端末に残っている。', live: 'alert', action: <ToneAction>再接続</ToneAction> } };
export const NotClosable: Story = { args: { closable: false } };

const all = (
  <div>
    <Banner tone="info" title="点検">12月3日 9時〜10時は記録できない。</Banner>
    <Banner tone="success">新しい版に更新した。</Banner>
    <Banner tone="warning" title="容量" action={<Link href="#">整理する</Link>}>保存の容量が残り10%。</Banner>
    <Banner tone="error" title="同期の停止">サーバーにつながらない。</Banner>
  </div>
);
export const AllTones: Story = { render: () => all };
export const Moss: Story = { render: () => all, globals: { theme: 'moss' } };
export const MossDark: Story = { render: () => all, globals: { theme: 'moss', mode: 'dark' } };

/** Long title / message / action. */
export const Stress = stressStory({
  states: ['default', 'error'],
  cases: (a) => contentCases((t) => (
    <Banner tone={a.__state === 'error' ? 'error' : 'info'} title={t} action={<Link href="#">{orShort(t, '詳しく')}</Link>}>
      {t}
    </Banner>
  )),
});

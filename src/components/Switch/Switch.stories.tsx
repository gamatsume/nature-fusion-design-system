import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = { title: 'Components/Switch', component: Switch, args: { children: '通知を受け取る' } } satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const WithDescription: Story = { args: { description: '記録の締め切りの前日に知らせる' } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } };
const settings = (
  <div style={{ display: 'grid', gap: 'var(--nf-space-component-m)', width: 320 }}>
    <Switch placement="end" defaultChecked>週の集計を表示</Switch>
    <Switch placement="end" description="記録のない日を点線で示す">空の日を表示</Switch>
    <Switch placement="end" disabled>自動で同期</Switch>
  </div>
);
export const SettingsList: Story = { render: () => settings };
export const Moss: Story = { render: () => settings, globals: { theme: 'moss' } };
export const MossDark: Story = { render: () => settings, globals: { theme: 'moss', mode: 'dark' } };

/** Long label / description, at the start and the end. */
export const Stress = stressStory({
  states: ['default', 'disabled'],
  cases: (a) => contentCases((t) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Switch disabled={a.__state === 'disabled'} description={t}>{t}</Switch>
      <Switch placement="end" defaultChecked disabled={a.__state === 'disabled'}>{t}</Switch>
    </div>
  )),
});

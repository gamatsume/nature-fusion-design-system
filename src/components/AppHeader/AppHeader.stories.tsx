import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, AppHeaderLink } from './AppHeader';
import { ModeToggle } from '../ModeToggle';
import { Button } from '../Button';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Dashboard/AppHeader',
  component: AppHeader,
  globals: { theme: 'moss' },
  args: {
    title: '苔庭の手帳',
    subtitle: '11月30日（日）',
    nav: (
      <>
        <AppHeaderLink href="#home" current>ホーム</AppHeaderLink>
        <AppHeaderLink href="#subs">サブスク</AppHeaderLink>
        <AppHeaderLink href="#notes">ノート</AppHeaderLink>
      </>
    ),
    tools: (
      <>
        <ModeToggle storageKey="nf-story-mode" />
        <Button variant="secondary">更新</Button>
      </>
    ),
  },
} satisfies Meta<typeof AppHeader>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const TitleOnly: Story = { args: { nav: undefined, tools: undefined } };
export const Sticky: Story = { args: { sticky: true } };
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
/** sticky + material: scroll the content under the bar. */
export const StickyMaterial: Story = {
  args: { sticky: true, material: true },
  render: (args) => (
    <div>
      <AppHeader {...args} />
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i} style={{ margin: 0, padding: '24px 16px', background: i % 3 ? undefined : 'var(--nf-color-primary-fill)', color: i % 3 ? undefined : 'var(--nf-color-primary-on-fill)' }}>
          {i + 1}. 苔の上の霧
        </p>
      ))}
    </div>
  ),
};

/** Long title / subtitle / links / tools; 0 / 1 / 100 links. */
export const Stress = stressStory({
  cases: () => [
    ...contentCases((t) => (
      <AppHeader
        title={t}
        subtitle={t}
        nav={<><AppHeaderLink href="#a" current>{t}</AppHeaderLink><AppHeaderLink href="#b">ノート</AppHeaderLink></>}
        tools={<Button variant="secondary">{orShort(t, '更新')}</Button>}
      />
    )),
    ...countCases((n) => (
      <AppHeader
        title="苔庭の手帳"
        nav={n ? <>{repeat(n, (i) => <AppHeaderLink key={i} href={`#l${i}`} current={i === 0}>リンク {i + 1}</AppHeaderLink>)}</> : undefined}
        tools={<ModeToggle storageKey="nf-story-mode" />}
      />
    )),
  ],
});

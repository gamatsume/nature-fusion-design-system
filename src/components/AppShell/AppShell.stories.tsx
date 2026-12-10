import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from './AppShell';
import { AppHeader } from '../AppHeader';
import { Footer } from '../Footer';
import { Header } from '../Header';
import { ModeToggle } from '../ModeToggle';
import { NavRail } from '../NavRail';
import { Navigation } from '../Navigation';
import { Panel } from '../Panel';
import { DashboardGrid } from '../DashboardGrid';
import { StatusBar, StatusItem } from '../StatusBar';
import { CalendarIcon, CheckIcon, EditIcon, HomeIcon, RefreshIcon } from '../../icons';

const rail = (
  <NavRail
    items={[
      { label: 'ホーム', href: '#home', icon: <HomeIcon />, current: true },
      { label: '予定', href: '#schedule', icon: <CalendarIcon />, badge: 2, badgeLabel: '今日の予定2件' },
      { label: '習慣', href: '#habit', icon: <CheckIcon /> },
      { label: 'サブスク', href: '#subs', icon: <RefreshIcon /> },
      { label: 'ノート', href: '#memo', icon: <EditIcon /> },
    ]}
  />
);
const lines = (n: number) => Array.from({ length: n }, (_, i) => <p key={i} style={{ margin: 0 }}>苔玉の水やり {i + 1}</p>);
const grid = (
  <div style={{ padding: 'var(--nf-space-s) var(--nf-grid-margin)' }}>
    <DashboardGrid
      items={['今日のマスト', '予定', '習慣', '続き具合', 'サブスク', 'からだ', 'メモ', '今週', 'フィード'].map((t, i) => ({
        id: t,
        label: t,
        span: 2,
        node: <Panel title={t}>{lines(2 + (i % 4))}</Panel>,
      }))}
    />
  </div>
);

const meta = {
  title: 'Dashboard/AppShell',
  component: AppShell,
  globals: { theme: 'moss' },
  parameters: { layout: 'fullscreen' },
  args: {
    nav: rail,
    header: <AppHeader title="苔庭の手帳" subtitle="11月26日（木）" tools={<ModeToggle storageKey="nf-story-mode" />} sticky />,
    status: (
      <StatusBar end="データはすべて架空">
        <StatusItem label="最終更新" tone="success">
          7:40
        </StatusItem>
        <StatusItem label="区画">9</StatusItem>
      </StatusBar>
    ),
    children: grid,
    mainId: 'main',
  },
} satisfies Meta<typeof AppShell>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
/** Header and Footer in their Moss variant (the Theme's default). */
export const SiteHeaderAndFooter: Story = {
  args: {
    header: (
      <Header
        logo={<a href="#home">苔庭の手帳</a>}
        navigation={<Navigation aria-label="表示" items={[{ label: '今日', href: '#today', current: true }, { label: '週', href: '#week' }, { label: '月', href: '#month' }]} />}
        actions={<ModeToggle storageKey="nf-story-mode" />}
        skipTo="#main"
      />
    ),
    status: (
      <Footer
        logo="苔庭の手帳"
        groups={[{ title: '案内', links: [{ label: '使い方', href: '#help' }, { label: 'プライバシー', href: '#privacy' }] }]}
        copyright="© 2026 Nature Fusion"
      />
    ),
  },
};
/** height="auto": as tall as the content (a preview inside a page). */
export const Auto: Story = { args: { height: 'auto', mainAs: 'div' } };

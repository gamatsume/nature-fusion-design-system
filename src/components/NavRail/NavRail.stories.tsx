import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavRail } from './NavRail';
import { CalendarIcon, CheckIcon, EditIcon, HomeIcon, RefreshIcon } from '../../icons';

const meta = {
  title: 'Dashboard/NavRail',
  component: NavRail,
  globals: { theme: 'moss' },
  parameters: { layout: 'fullscreen' },
  args: {
    items: [
      { label: 'ホーム', href: '#home', icon: <HomeIcon />, current: true },
      { label: '予定', href: '#schedule', icon: <CalendarIcon />, badge: 2, badgeLabel: '今日の予定2件' },
      { label: '習慣', href: '#habit', icon: <CheckIcon /> },
      { label: 'サブスク', href: '#subs', icon: <RefreshIcon /> },
      { label: 'ノート', href: '#memo', icon: <EditIcon /> },
    ],
  },
  render: (args) => (
    <div style={{ height: 480, display: 'flex' }}>
      <NavRail {...args} />
    </div>
  ),
} satisfies Meta<typeof NavRail>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
/** Labels only (no icons). */
export const TextOnly: Story = {
  args: { items: meta.args.items.map(({ icon: _icon, ...item }) => item) },
};
/** Below 768px: the bar along the bottom. */
export const Bottom: Story = {
  globals: { theme: 'moss', viewport: { value: 'mobile1' } },
  render: (args) => <NavRail {...args} />,
};

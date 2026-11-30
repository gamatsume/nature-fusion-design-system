import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, AppHeaderLink } from './AppHeader';
import { ModeToggle } from '../ModeToggle';
import { Button } from '../Button';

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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Navigation } from '../Navigation';
import { Header } from './Header';

const items = [
  { label: 'ホーム', href: '#home', current: true },
  { label: 'サービス', href: '#service' },
  { label: '事例', href: '#works' },
  { label: '会社概要', href: '#about' },
  { label: 'お問い合わせ', href: '#contact' },
];

const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: { layout: 'fullscreen' },
  args: {
    logo: <a href="#home">Nature Fusion</a>,
    navigation: <Navigation items={items} />,
    skipTo: '#main',
  },
  argTypes: { variant: { control: 'inline-radio', options: [undefined, 'standard', 'ocean'] } },
} satisfies Meta<typeof Header>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Standard: Story = { args: { variant: 'standard' } };
export const Ocean: Story = { args: { variant: 'ocean' }, globals: { theme: 'ocean' } };
export const StandardMaterial: Story = { args: { variant: 'standard', material: true } };
export const ThemeDefault: Story = {};
export const SP: Story = { globals: { viewport: { value: 'sp' } } };
export const DrawerActions: Story = {
  args: { drawerActions: <Button>予約する</Button> },
  globals: { viewport: { value: 'sp' } },
};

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
  argTypes: {
    variant: { control: 'inline-radio', options: [undefined, 'standard', 'ocean'] },
    menu: { control: 'inline-radio', options: ['responsive', 'always'] },
    menuButton: { control: 'inline-radio', options: ['label', 'icon'] },
  },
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

const whaleItems = [
  { label: 'トップ', href: '#top' },
  { label: '研究', href: '#research', current: true },
  { label: '個体の図鑑', href: '#whales' },
  { label: 'ツアー', href: '#tours' },
  { label: '財団について', href: '#about' },
];
/** menu="always": menu button at every width, full-screen menu (a multi-page Ocean site). */
export const MenuAlways: Story = {
  args: {
    menu: 'always',
    logo: <a href="#top">Whale Song</a>,
    navigation: <Navigation items={whaleItems} />,
    drawerActions: <Button>ツアーを予約</Button>,
  },
  globals: { theme: 'ocean' },
};
export const MenuAlwaysSP: Story = { ...MenuAlways, globals: { theme: 'ocean', viewport: { value: 'sp' } } };
export const MenuAlwaysMoss: Story = { args: { ...MenuAlways.args, variant: 'standard' }, globals: { theme: 'moss' } };

/** menuButton="icon": the menu and close buttons show the icon only (named by menuLabel / closeLabel). */
export const MenuButtonIcon: Story = { args: { menuButton: 'icon' }, globals: { viewport: { value: 'sp' } } };
export const MenuButtonIconOcean: Story = {
  args: { variant: 'ocean', menuButton: 'icon' },
  globals: { theme: 'ocean', viewport: { value: 'sp' } },
};
export const MenuButtonIconAlways: Story = { args: { ...MenuAlways.args, menuButton: 'icon' }, globals: { theme: 'ocean' } };
export const MenuButtonIconAlwaysMoss: Story = {
  args: { ...MenuAlways.args, variant: 'standard', menuButton: 'icon' },
  globals: { theme: 'moss' },
};

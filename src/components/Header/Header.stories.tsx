import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactElement } from 'react';
import { Button } from '../Button';
import { Navigation } from '../Navigation';
import { Switch } from '../Switch';
import { useMotionPreference } from '../MotionPreference';
import { Header } from './Header';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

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
    surface: { control: 'inline-radio', options: ['default', 'transparent', 'veil'] },
  },
} satisfies Meta<typeof Header>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Standard: Story = { args: { variant: 'standard' } };
export const Ocean: Story = { args: { variant: 'ocean' }, globals: { theme: 'ocean' } };
export const StandardMaterial: Story = { args: { variant: 'standard', material: true } };
/** Over a tall page, so veil can be seen by scrolling. */
const tall = [
  (Story: () => ReactElement) => (
    <>
      <Story />
      <div style={{ height: '200vh', background: 'linear-gradient(to bottom, var(--nf-color-surface-container-low-fill), var(--nf-color-secondary-container-fill))' }} />
    </>
  ),
];
export const StandardTransparent: Story = { args: { variant: 'standard', surface: 'transparent' }, decorators: tall };
export const StandardVeil: Story = { args: { variant: 'standard', surface: 'veil' }, decorators: tall };
export const OceanTransparent: Story = { args: { variant: 'ocean', surface: 'transparent' }, globals: { theme: 'ocean' }, decorators: tall };
export const OceanVeil: Story = { args: { variant: 'ocean', surface: 'veil' }, globals: { theme: 'ocean' }, decorators: tall };
export const ThemeDefault: Story = {};
export const SP: Story = { globals: { viewport: { value: 'sp' } } };
export const DrawerActions: Story = {
  args: { drawerActions: <Button>予約する</Button> },
  globals: { viewport: { value: 'sp' } },
};
/** A setting in drawerActions (a Switch) applies at once and keeps the menu open. */
function MotionSwitch() {
  const { paused, setPaused } = useMotionPreference();
  return (
    <Switch checked={paused} onCheckedChange={setPaused} placement="end">
      動きを止める
    </Switch>
  );
}
export const DrawerSetting: Story = {
  args: { drawerActions: <MotionSwitch /> },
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

/** Long logo / links / actions; 1 / 12 links; menu by arg. */
export const Stress = stressStory({
  args: { menu: 'responsive' },
  argTypes: { menu: { name: 'menu', control: 'inline-radio', options: ['responsive', 'always'] } },
  cases: (a) => [
    ...contentCases((t) => (
      <Header
        variant="standard"
        menu={a.menu as 'responsive'}
        logo={<a href="#home">{t}</a>}
        navigation={<Navigation items={[{ label: t, href: '#a', current: true }, { label: '事例', href: '#b' }]} />}
        actions={<Button size="s">{orShort(t, '予約')}</Button>}
      />
    ), ['short', 'ja', 'jaWord', 'url']),
    ...countCases(
      (n) => <Header variant="standard" menu={a.menu as 'responsive'} logo={<a href="#home">Nature Fusion</a>} navigation={<Navigation items={repeat(n, (i) => ({ label: `項目 ${i + 1}`, href: `#n${i}`, current: i === 0 }))} />} />,
      [1, 12],
    ),
  ],
});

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
export const Mist: Story = { args: { variant: 'mist' }, globals: { theme: 'mist' } };
/** A narrow box (320): the menu button shows the icon only (named by its hidden label), so the logo keeps its room. */
export const Narrow320: Story = {
  args: { variant: 'standard', logo: <a href="#top">Nature Fusion</a> },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};
/** Moss with variant="standard": the menu button as high as the s Buttons in actions (28px; the hit area stays 48px). */
export const StandardMossActions: Story = {
  args: { variant: 'standard', actions: <Button variant="secondary" size="s" lang="en">EN</Button> },
  globals: { theme: 'moss', viewport: { value: 'sp' } },
};
export const StandardMossActionsIcon: Story = { args: { ...StandardMossActions.args, menuButton: 'icon' }, globals: StandardMossActions.globals };
/** menu="both": the navigation in the bar from pc, and the menu button beside it at every width (the drawer, as below pc). */
export const MenuBoth: Story = { args: { variant: 'standard', menu: 'both', menuButton: 'icon', menuButtonVariant: 'plain', menuIcon: 'horizon' } };
export const MenuBothSP: Story = { ...MenuBoth, globals: { viewport: { value: 'sp' } } };
/** menuIcon="horizon" with a label: the two lines, then the label. */
export const MenuIconHorizonLabel: Story = { args: { variant: 'standard', menu: 'both', menuIcon: 'horizon' } };

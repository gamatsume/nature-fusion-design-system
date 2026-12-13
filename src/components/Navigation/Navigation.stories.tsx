import type { Meta, StoryObj } from '@storybook/react-vite';
import { Navigation, NavigationPlacementContext } from './Navigation';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';
import { StressMatrix } from '../../stories/stress';

const items = [
  { label: 'ホーム', href: '#home', current: true },
  { label: 'サービス', href: '#service' },
  { label: '事例', href: '#works' },
  { label: '会社概要', href: '#about' },
];

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  args: { items },
} satisfies Meta<typeof Navigation>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Bar: Story = {};
export const Drawer: Story = {
  decorators: [
    (Story) => (
      <NavigationPlacementContext.Provider value={{ placement: 'drawer' }}>
        <div style={{ maxWidth: 320 }}>
          <Story />
        </div>
      </NavigationPlacementContext.Provider>
    ),
  ],
};

const withChildren = [
  { label: 'ホーム', href: '#home' },
  {
    label: '事例',
    href: '#works',
    items: [
      { label: '港の案内板', href: '#works-port', current: true },
      { label: '森の地図', href: '#works-forest' },
      { label: '潮見表のアプリ', href: '#works-tide' },
    ],
  },
  { label: '会社概要', href: '#about' },
];

/** Child items: the bar shows the parents only (the parent of the current page carries the line). */
export const ChildrenBar: Story = { args: { items: withChildren } };
/** Child items in the drawer: an indented list on a thin line; the parent of the current page is bold. */
export const ChildrenDrawer: Story = { ...Drawer, args: { items: withChildren } };

/** Long items; 0 / 1 / 12 items; bar or drawer by arg. */
export const Stress = stressStory({
  args: { placement: 'bar' },
  argTypes: { placement: { name: '置き場所', control: 'inline-radio', options: ['bar', 'drawer'] } },
  render: (a) => (
    <NavigationPlacementContext.Provider value={{ placement: a.placement as 'drawer' }}>
      <StressMatrix
        width={a.__width}
        cases={[
          ...contentCases((t) => <Navigation items={[{ label: t, href: '#a', current: true }, { label: '事例', href: '#b' }]} />),
          ...countCases((n) => <Navigation items={repeat(n, (i) => ({ label: `項目 ${i + 1}`, href: `#n${i}`, current: i === 0 }))} />, [0, 1, 12]),
          ...contentCases((t) => <Navigation items={[{ label: '事例', href: '#c', items: [{ label: t, href: '#c1', current: true }, { label: '森の地図', href: '#c2' }] }]} />),
        ]}
      />
    </NavigationPlacementContext.Provider>
  ),
});

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Navigation, NavigationPlacementContext } from './Navigation';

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

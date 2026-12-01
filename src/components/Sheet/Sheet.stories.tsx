import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Sheet, SheetClose } from './Sheet';

const body = (
  <>
    {Array.from({ length: 12 }, (_, i) => (
      <p key={i}>苔の記録 {i + 1}：朝の水やり、半日陰、湿度 70%。</p>
    ))}
  </>
);

const meta = {
  title: 'Components/Sheet',
  component: Sheet,
  args: { trigger: <Button>詳細を見る</Button>, title: 'スナゴケ', description: '屋上の鉢・11/16 から記録', children: body },
} satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Bottom: Story = { args: { side: 'bottom' } };
export const BottomFull: Story = { args: { side: 'bottom', defaultDetent: 'full' } };
export const Right: Story = { args: { side: 'right' } };
export const WithFooter: Story = {
  args: {
    footer: (
      <>
        <SheetClose render={<Button variant="secondary" />}>閉じる</SheetClose>
        <Button>記録を編集</Button>
      </>
    ),
  },
};
export const Moss: Story = {
  args: { side: 'right' },
  globals: { theme: 'moss' },
};
export const Ocean: Story = {
  args: { side: 'bottom' },
  globals: { theme: 'ocean' },
};
export const Dark: Story = { globals: { mode: 'dark' } };
export const MossDark: Story = { args: { side: 'right' }, globals: { theme: 'moss', mode: 'dark' } };

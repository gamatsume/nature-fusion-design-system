import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Hero } from './Hero';

const meta = {
  title: 'Components/Hero',
  component: Hero,
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Nature Fusion',
    title: '大きく、静かな海へ',
    lead: '自然の情景をウェブサイトに溶け込ませるデザインシステム。',
    actions: (
      <>
        <Button>はじめる</Button>
        <Button variant="secondary">詳しく見る</Button>
      </>
    ),
  },
  argTypes: { variant: { control: 'inline-radio', options: [undefined, 'standard', 'ocean'] } },
} satisfies Meta<typeof Hero>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Standard: Story = { args: { variant: 'standard' } };
export const Ocean: Story = { args: { variant: 'ocean' }, globals: { theme: 'ocean' } };
export const WithEffectSlot: Story = {
  args: {
    variant: 'ocean',
    effect: <div style={{ position: 'absolute', inset: 0, border: '2px dashed currentColor', opacity: 0.3 }} />,
  },
  globals: { theme: 'ocean' },
};

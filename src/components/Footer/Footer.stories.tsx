import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';

const meta = {
  title: 'Components/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
  args: {
    logo: <a href="#home">Nature Fusion</a>,
    description: 'Nature, fused into design',
    groups: [
      { title: 'サービス', links: [{ label: '制作', href: '#make' }, { label: '運用', href: '#run' }] },
      { title: '会社', links: [{ label: '会社概要', href: '#about' }, { label: '採用', href: '#jobs' }] },
      { title: 'サポート', links: [{ label: 'お問い合わせ', href: '#contact' }, { label: 'プライバシー', href: '#privacy' }] },
    ],
    copyright: '© 2026 Nature Fusion',
  },
  argTypes: { variant: { control: 'inline-radio', options: [undefined, 'standard', 'ocean'] } },
} satisfies Meta<typeof Footer>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Standard: Story = { args: { variant: 'standard' } };
export const Ocean: Story = { args: { variant: 'ocean' }, globals: { theme: 'ocean' } };

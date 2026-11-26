import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';

const media = (
  <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="160" height="90" fill="var(--nf-color-primary-container-fill)" />
    <path d="M0 60q40-16 80 0t80 0v30H0z" fill="var(--nf-color-primary-fill)" opacity="0.5" />
  </svg>
);

const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: '海の色をトークンにする',
    href: '#card',
    meta: '2026.11.26',
    media,
    children: <p>深海から海面までの青を、パレットの組合せで表す。</p>,
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Card>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Linked: Story = {};
export const Static: Story = { args: { href: undefined } };
export const WithoutMedia: Story = { args: { media: undefined } };

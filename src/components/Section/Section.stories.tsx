import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../Link';
import { Section } from './Section';

const meta = {
  title: 'Components/Section',
  component: Section,
  args: {
    id: 'tools',
    number: '03',
    eyebrow: '道具',
    title: '暮らしの道具',
    lead: '器・布・木と竹。',
    children: <p style={{ margin: 0 }}>藍釉の飯碗、藍染の手ぬぐい、栗の木のへら。</p>,
  },
} satisfies Meta<typeof Section>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SpacingL: Story = { args: { spacing: 'l' } };
export const NoNumber: Story = { args: { number: undefined } };
export const NoRule: Story = { args: { number: undefined, rule: false } };
export const WithActions: Story = { args: { actions: <Link href="#tools">すべて見る</Link> } };
export const Sequence: Story = {
  render: () => (
    <>
      {['観察', '言葉', '道具'].map((label, i) => (
        <Section key={label} id={`seq-${i}`} number={`0${i + 1}`} eyebrow={label} title={label}>
          <p style={{ margin: 0 }}>本文</p>
        </Section>
      ))}
    </>
  ),
};
export const Dark: Story = { globals: { mode: 'dark' } };
export const Moss: Story = { args: { spacing: 'l' }, globals: { theme: 'moss' } };
export const MossDark: Story = { args: { spacing: 'l' }, globals: { theme: 'moss', mode: 'dark' } };

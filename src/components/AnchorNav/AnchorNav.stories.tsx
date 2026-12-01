import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { AnchorNav, type AnchorNavProps } from './AnchorNav';

const sections = [
  { id: 'observe', label: '観察', title: '桔梗の青紫', text: '朝の庭で、桔梗の花は深く沈んだ青紫に見える。' },
  { id: 'words', label: '言葉', title: '紺桔梗と、斜めの光', text: '紺桔梗 = 基準の色。光 = 左上から 27deg。' },
  { id: 'tools', label: '道具', title: '暮らしの道具', text: '藍釉の飯碗、藍染の手ぬぐい、栗の木のへら。' },
  { id: 'visit', label: '見学', title: '工房見学', text: '月に二度、土曜の午後。' },
  { id: 'faq', label: 'よくある質問', title: 'よくある質問', text: '送料・お手入れ・修理について。' },
];

function Gallery(props: Partial<AnchorNavProps>) {
  const vertical = props.orientation === 'vertical';
  return (
    <div style={{ display: 'grid', gridTemplateColumns: vertical ? 'auto minmax(0, 1fr)' : undefined, columnGap: 'var(--nf-space-m)', alignItems: 'start' }}>
      <AnchorNav items={sections.map(({ id, label }) => ({ id, label }))} title="Kikyo" label="Kikyo の目次" {...props} />
      <div>
        {sections.map((s, i) => (
          <Section key={s.id} id={s.id} number={String(i + 1).padStart(2, '0')} eyebrow={s.label} title={s.title}>
            <p style={{ margin: 0, minHeight: '50vh' }}>{s.text}</p>
          </Section>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Components/AnchorNav',
  component: AnchorNav,
  args: { items: sections.map(({ id, label }) => ({ id, label })) },
  render: (args) => <Gallery orientation={args.orientation} sticky={args.sticky} />,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof AnchorNav>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = { args: { orientation: 'vertical' } };
export const Horizontal: Story = { args: { orientation: 'horizontal' } };
export const Auto: Story = { args: { orientation: 'auto' } };
export const Dark: Story = { args: { orientation: 'vertical' }, globals: { mode: 'dark' } };
export const Moss: Story = { args: { orientation: 'horizontal' }, globals: { theme: 'moss' } };
export const MossDark: Story = { args: { orientation: 'horizontal' }, globals: { theme: 'moss', mode: 'dark' } };
export const Ocean: Story = { args: { orientation: 'vertical' }, globals: { theme: 'ocean' } };

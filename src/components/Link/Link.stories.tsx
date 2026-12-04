import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = { title: 'Components/Link', component: Link, args: { href: '#', children: 'リンクテキスト' } } satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const External: Story = { args: { href: 'https://example.com', external: true, children: '外部サイト' } };

/** Long link text in a sentence, internal and external. */
export const Stress = stressStory({
  cases: () => contentCases((t) => (
    <p style={{ margin: 0 }}>
      本文の中の <Link href="#">{t}</Link> と <Link href="https://example.com" external>{t}</Link>
    </p>
  )),
});

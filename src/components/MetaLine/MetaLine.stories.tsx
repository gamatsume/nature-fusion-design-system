import type { Meta, StoryObj } from '@storybook/react-vite';
import { MetaLine } from './MetaLine';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Dashboard/MetaLine',
  component: MetaLine,
  globals: { theme: 'moss' },
  args: { children: ['苔の便り', '11月30日', '3分'] },
} satisfies Meta<typeof MetaLine>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Slash: Story = { args: { separator: '/' } };

/** Long parts; 0 / 1 / 100 parts. */
export const Stress = stressStory({
  cases: () => [
    ...contentCases((t) => <MetaLine>{[t, '11月30日', t]}</MetaLine>),
    ...countCases((n) => <MetaLine>{repeat(n, (i) => `項目${i + 1}`)}</MetaLine>),
  ],
});

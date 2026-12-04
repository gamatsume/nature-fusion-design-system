import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stat, StatGroup } from './Stat';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Dashboard/Stat',
  component: Stat,
  globals: { theme: 'moss' },
  args: { label: '達成率', value: '86', unit: '%', meter: 0.86, note: '先月 +4' },
  decorators: [(Story) => <StatGroup><Story /></StatGroup>],
} satisfies Meta<typeof Stat>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Small: Story = { args: { size: 's', note: undefined } };
export const Group: Story = {
  render: () => (
    <>
      <Stat label="達成率" value="86" unit="%" meter={0.86} />
      <Stat label="連続" value="12" unit="日" />
      <Stat label="今月" value="25" unit="/ 30日" />
    </>
  ),
};

/** Long label / value / unit / note; a large number; meter out of range. */
export const Stress = stressStory({
  cases: () => [
    ...contentCases((t) => <Stat label={t} value={orShort(t, '86')} unit={t} note={t} meter={0.86} />),
    { label: '大きな数', render: () => <Stat label="歩数" value={S.number} unit="歩" note="先月 +1,234,567" /> },
    { label: 'meter 1.5 / -0.2', render: () => <><Stat label="超過" value="150" unit="%" meter={1.5} /><Stat label="負" value="-20" unit="%" meter={-0.2} size="s" /></> },
  ],
});

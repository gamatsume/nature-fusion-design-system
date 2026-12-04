import type { Meta, StoryObj } from '@storybook/react-vite';
import { ModeToggle } from './ModeToggle';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Dashboard/ModeToggle',
  component: ModeToggle,
  globals: { theme: 'moss' },
  args: { storageKey: 'nf-story-mode' },
} satisfies Meta<typeof ModeToggle>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Light: Story = { globals: { theme: 'moss', mode: 'light' } };
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
export const CustomLabels: Story = { args: { darkLabel: '夜', lightLabel: '昼' } };

/** Long labels. */
export const Stress = stressStory({
  states: ['default', 'disabled'],
  cases: (a) => contentCases((t) => <ModeToggle storageKey="nf-story-mode" darkLabel={t} lightLabel={t} disabled={a.__state === 'disabled'} />, ['short', 'ja', 'jaWord']),
});

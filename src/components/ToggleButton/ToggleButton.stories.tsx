import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleButton, ToggleButtonGroup } from './ToggleButton';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/ToggleButton',
  component: ToggleButton,
  args: { children: 'お気に入り' },
} satisfies Meta<typeof ToggleButton>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Off: Story = {};
export const On: Story = { args: { defaultPressed: true } };
export const Small: Story = { args: { size: 's', defaultPressed: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Dark: Story = { args: { defaultPressed: true }, globals: { mode: 'dark' } };
export const Group: Story = {
  render: function Render() {
    const [value, setValue] = useState(['all']);
    return (
      <ToggleButtonGroup aria-label="時間帯" value={value} onValueChange={(v) => v.length && setValue(v)}>
        <ToggleButton value="all" size="s">すべて</ToggleButton>
        <ToggleButton value="day" size="s">昼</ToggleButton>
        <ToggleButton value="night" size="s">夜</ToggleButton>
      </ToggleButtonGroup>
    );
  },
};
export const GroupMultiple: Story = {
  render: () => (
    <ToggleButtonGroup aria-label="素材" multiple defaultValue={['ki']}>
      <ToggleButton value="utsuwa" size="s">器</ToggleButton>
      <ToggleButton value="nuno" size="s">布</ToggleButton>
      <ToggleButton value="ki" size="s">木</ToggleButton>
    </ToggleButtonGroup>
  ),
};

/** Long labels alone and in a group; 1 / 12 buttons in a group. */
export const Stress = stressStory({
  states: ['default', 'disabled'],
  cases: (a) => {
    const disabled = a.__state === 'disabled';
    return [
      ...contentCases((t) => (
        <div style={{ display: 'grid', gap: 8 }}>
          <ToggleButton defaultPressed disabled={disabled}>{t}</ToggleButton>
          <ToggleButtonGroup aria-label="時間帯" defaultValue={['a']}>
            <ToggleButton value="a" size="s" disabled={disabled}>{t}</ToggleButton>
            <ToggleButton value="b" size="s" disabled={disabled}>昼</ToggleButton>
          </ToggleButtonGroup>
        </div>
      )),
      ...countCases(
        (n) => <ToggleButtonGroup aria-label="多い" defaultValue={['v0']}>{repeat(n, (i) => <ToggleButton key={i} value={`v${i}`} size="s" disabled={disabled}>選択 {i + 1}</ToggleButton>)}</ToggleButtonGroup>,
        [1, 12],
      ),
    ];
  },
});

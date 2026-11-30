import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleButton, ToggleButtonGroup } from './ToggleButton';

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

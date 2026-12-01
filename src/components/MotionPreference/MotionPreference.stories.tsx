import { useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MotionPauseToggle, MotionPreference } from './MotionPreference';
import { setMotionPaused } from './motionPause';

const meta = {
  title: 'Components/MotionPauseToggle',
  component: MotionPauseToggle,
  args: { storageKey: 'nf-story-motion' },
} satisfies Meta<typeof MotionPauseToggle>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Sets <html data-motion> for the story; restores it on leave. */
const WithPaused = ({ paused, children }: { paused: boolean; children: React.ReactNode }) => {
  useEffect(() => {
    setMotionPaused(paused, null);
    return () => setMotionPaused(false, null);
  }, [paused]);
  return <>{children}</>;
};

export const Running: Story = { decorators: [(S) => <WithPaused paused={false}><S /></WithPaused>] };
export const Paused: Story = { decorators: [(S) => <WithPaused paused><S /></WithPaused>] };
export const Small: Story = { args: { size: 's' } };
export const CustomLabels: Story = { args: { pauseLabel: '一時停止', playLabel: '再生' } };
export const InPreference: Story = {
  render: (args) => (
    <MotionPreference storageKey="nf-story-motion">
      <MotionPauseToggle {...args} storageKey={undefined} />
    </MotionPreference>
  ),
};

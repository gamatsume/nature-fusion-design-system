import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusBar, StatusItem } from './StatusBar';

const meta = {
  title: 'Dashboard/StatusBar',
  component: StatusBar,
  globals: { theme: 'moss' },
  parameters: { layout: 'fullscreen' },
  args: {
    children: (
      <>
        <StatusItem label="最終更新" tone="success">
          11月26日 7:40
        </StatusItem>
        <StatusItem label="区画">11</StatusItem>
        <StatusItem label="並び順">このブラウザに保存</StatusItem>
      </>
    ),
    end: 'データはすべて架空',
  },
} satisfies Meta<typeof StatusBar>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
export const Tones: Story = {
  args: {
    children: (
      <>
        <StatusItem tone="success">同期済み</StatusItem>
        <StatusItem tone="warning">同期待ち 2件</StatusItem>
        <StatusItem tone="error">同期できなかった</StatusItem>
        <StatusItem tone="neutral">オフライン</StatusItem>
      </>
    ),
    end: undefined,
  },
};
/** live: changes are read aloud. */
export const Live: Story = { args: { live: true } };

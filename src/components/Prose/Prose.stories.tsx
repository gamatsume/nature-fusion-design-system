import type { Meta, StoryObj } from '@storybook/react-vite';
import { Prose } from './Prose';

const meta = {
  title: 'Dashboard/Prose',
  component: Prose,
  globals: { theme: 'moss' },
  args: {
    children: (
      <>
        <h2>今週の目的</h2>
        <p>苔庭の手入れを <a href="#guide">手順書</a> どおりに進める。<strong>水やりは朝</strong>。</p>
        <ul>
          <li>杉苔の区画を広げる</li>
          <li>落ち葉を <code>週2回</code> 拾う</li>
        </ul>
        <blockquote>小さく、続ける。</blockquote>
      </>
    ),
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
} satisfies Meta<typeof Prose>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};

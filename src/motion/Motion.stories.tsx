import { useState } from 'react';
import { flushSync } from 'react-dom';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useAnchorLanding } from './useAnchorLanding';
import { startViewTransition } from './viewTransition';

const meta = { title: 'Motion/Transitions' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const box = { padding: 24, borderRadius: 12, background: 'var(--nf-color-surface-container-fill)' };

export const AnchorLanding: Story = {
  render: function Render() {
    useAnchorLanding();
    return (
      <div>
        <nav style={{ display: 'flex', gap: 16 }}>
          <a href="#motion-story-a">見出し A</a>
          <a href="#motion-story-b">見出し B</a>
        </nav>
        <div style={{ height: '120vh' }} />
        <h2 id="motion-story-a">見出し A</h2>
        <div style={{ height: '80vh' }} />
        <h2 id="motion-story-b">見出し B</h2>
        <div style={{ height: '80vh' }} />
      </div>
    );
  },
};

export const CardToDetail: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    const toggle = () => startViewTransition(() => flushSync(() => setOpen((o) => !o)));
    return (
      <div style={{ maxWidth: 480 }}>
        {open ? (
          <div style={{ ...box, viewTransitionName: 'nf-story-card', minHeight: 240 }}>
            <h3 style={{ marginTop: 0 }}>詳細</h3>
            <button type="button" onClick={toggle}>戻る</button>
          </div>
        ) : (
          <button type="button" onClick={toggle} style={{ ...box, viewTransitionName: 'nf-story-card', width: 160, border: 0 }}>
            カード
          </button>
        )}
      </div>
    );
  },
};

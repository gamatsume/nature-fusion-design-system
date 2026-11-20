import type { Meta, StoryObj } from '@storybook/react-vite';
import { fontSize, spacing, vars } from './tokens';

const meta = { title: 'Foundations/Tokens' } satisfies Meta;
export default meta;

const th = { textAlign: 'left', padding: '4px 16px 4px 0', fontWeight: 600 } as const;
const td = { padding: '4px 16px 4px 0', verticalAlign: 'middle' } as const;

export const FontSize: StoryObj = {
  render: () => (
    <div>
      {Object.entries(fontSize).reverse().map(([name, px]) => (
        <div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 8 }}>
          <code style={{ width: 120, flexShrink: 0 }}>{name} / {px}</code>
          <span style={{ fontSize: vars.fontSize[name as keyof typeof vars.fontSize], lineHeight: 1.2, whiteSpace: 'nowrap' }}>
            Nature Fusion
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Spacing: StoryObj = {
  render: () => (
    <table style={{ borderCollapse: 'collapse', fontFamily: 'system-ui' }}>
      <thead>
        <tr><th style={th}>token</th><th style={th}>SP</th><th style={th}>tablet</th><th style={th}>pc</th><th style={th}>current (resize viewport)</th></tr>
      </thead>
      <tbody>
        {Object.entries(spacing).map(([name, v]) => (
          <tr key={name}>
            <td style={td}><code>{name}</code></td>
            <td style={td}>{v.sp}</td><td style={td}>{v.tablet}</td><td style={td}>{v.pc}</td>
            <td style={td}>
              <div style={{ height: 12, width: vars.spacing[name as keyof typeof vars.spacing], background: '#5b8c5a' }} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

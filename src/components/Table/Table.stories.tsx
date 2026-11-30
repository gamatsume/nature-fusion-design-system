import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table } from './Table';

const rows = [
  ['音楽', '月', '980'],
  ['動画', '月', '1,490'],
  ['クラウド保存', '年', '13,000'],
  ['ニュース', '月', '1,800'],
];

const meta = {
  title: 'Dashboard/Table',
  component: Table,
  globals: { theme: 'moss' },
  args: {
    caption: 'サブスク',
    children: (
      <>
        <thead>
          <tr>
            <th scope="col">名称</th>
            <th scope="col" data-width="fit">周期</th>
            <th scope="col" data-numeric>金額（円）</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([n, c, v]) => (
            <tr key={n}>
              <th scope="row">{n}</th>
              <td data-width="fit">{c}</td>
              <td data-numeric>{v}</td>
            </tr>
          ))}
        </tbody>
      </>
    ),
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
} satisfies Meta<typeof Table>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Zebra: Story = { args: { zebra: true } };
export const StickyHeader: Story = { args: { stickyHeader: true, maxHeight: '6rem' } };
export const HiddenCaption: Story = { args: { hideCaption: true } };

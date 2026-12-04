import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';
import { Button } from '../Button';
import { Dialog } from '../Dialog';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const items = [
  { label: '北海道', value: 'hokkaido' },
  { label: '東京都', value: 'tokyo' },
  { label: '大阪府', value: 'osaka' },
  { label: '沖縄県', value: 'okinawa', disabled: true },
];
const meta = { title: 'Components/Select', component: Select, args: { label: '都道府県', items } } satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: { defaultValue: 'tokyo' } };
export const Disabled: Story = { args: { disabled: true } };
export const Error: Story = { args: { error: '選択してください' } };
export const Required: Story = { args: { required: true } };
/** Inside a Dialog: the list opens above the dialog and can be chosen with mouse and touch. */
export const InDialog: Story = {
  render: (args) => (
    <Dialog trigger={<Button>開く</Button>} title="予約" defaultOpen>
      <Select {...args} />
    </Dialog>
  ),
};
export const WithDescription: Story = { args: { description: '記録を見せる相手の範囲' } };

/** Long label / description / chosen item / error; 0 / 1 / 100 items. The list opens by click (Select has no open prop). */
export const Stress = stressStory({
  states: ['default', 'error', 'disabled'],
  cases: (a) => {
    const disabled = a.__state === 'disabled';
    const error = a.__state === 'error';
    return [
      ...contentCases((t) => (
        <Select label={t} description={t} items={[{ label: t, value: 'a' }, { label: '東京都', value: 'b' }]} defaultValue="a" disabled={disabled} error={error ? t : undefined} />
      )),
      ...countCases((n) => (
        <Select label="都道府県" items={repeat(n, (i) => ({ label: `項目 ${i + 1}`, value: `v${i}` }))} disabled={disabled} error={error ? '選択する' : undefined} />
      )),
    ];
  },
});

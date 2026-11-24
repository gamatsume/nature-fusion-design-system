import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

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

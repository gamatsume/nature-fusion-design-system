import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kirie } from './Kirie';

/** A gray placeholder picture (bands of hills under a pale sky) in the theme's colors. */
const scene = (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="250" fill="var(--nf-color-scene-sky)" />
    <path d="M0 150q90-50 190-20t210-30v150H0z" fill="var(--nf-color-surface-container-high-fill)" />
    <path d="M0 190q120-40 230-10t170-10v80H0z" fill="var(--nf-color-on-surface-variant)" />
  </svg>
);

const meta = {
  title: 'Components/Kirie',
  component: Kirie,
  globals: { theme: 'mist' },
  args: { ratio: '16 / 10', label: '霞む丘の絵', children: scene, effect: 'kiribare' },
  argTypes: { effect: { control: 'inline-radio', options: ['kiribare', 'kumorigarasu', 'togasumi', 'kobo'] } },
} satisfies Meta<typeof Kirie>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Kiribare: Story = {};
/** Decorative pictures only: it clears by pointer alone. */
export const Kumorigarasu: Story = { args: { effect: 'kumorigarasu', label: undefined, decorative: true } };
export const Togasumi: Story = { args: { effect: 'togasumi' } };
export const Kobo: Story = { args: { effect: 'kobo' } };
export const KoboDark: Story = { args: { effect: 'kobo' }, globals: { theme: 'mist', mode: 'dark' } };

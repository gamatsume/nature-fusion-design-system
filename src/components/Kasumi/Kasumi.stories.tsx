import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kasumi, KasumiLayer } from './Kasumi';

const layers = [
  { title: '霧の朝', text: '庭はまだ白い。近くの石だけが見える。', ground: undefined },
  { title: '三つの石', text: '一つずつ近づくと、形が見えてくる。', ground: 'low' as const },
  { title: '砂紋', text: '同じ間を空けて引いた線が、霧の下に続く。', ground: 'container' as const },
  { title: '晴れ間', text: '日が差しても、濃さがわずかに変わるだけ。', ground: 'low' as const },
];

const meta = {
  title: 'Components/Kasumi',
  component: Kasumi,
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'mist' },
  render: (args) => (
    <Kasumi {...args}>
      {layers.map((l) => (
        <KasumiLayer key={l.title} as="section" ground={l.ground}>
          <h2 className="nf-typescale-display-sm">{l.title}</h2>
          <p>{l.text}</p>
        </KasumiLayer>
      ))}
    </Kasumi>
  ),
} satisfies Meta<typeof Kasumi>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Light: Story = {};
export const Dark: Story = { globals: { theme: 'mist', mode: 'dark' } };
export const SP: Story = { globals: { theme: 'mist', viewport: { value: 'sp' } } };
/** Other Themes are not designed for Kasumi: shown for comparison only. */
export const Base: Story = { globals: { theme: 'base' } };

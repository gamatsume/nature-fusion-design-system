import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, AccordionItem } from './Accordion';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = { title: 'Components/Accordion', component: Accordion } satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem title="送料はいくらですか？">全国一律 500円。5,000円以上で無料。</AccordionItem>
      <AccordionItem title="返品できますか？">到着後 7日以内なら返品可。</AccordionItem>
      <AccordionItem title="支払い方法" disabled>準備中</AccordionItem>
    </Accordion>
  ),
};
export const Multiple: Story = { ...Default, args: { multiple: true } };
/** Headers as h2 (headingLevel), for an accordion right under the page title. */
export const HeadingLevel: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem headingLevel={2} title="送料はいくらですか？">全国一律 500円。5,000円以上で無料。</AccordionItem>
      <AccordionItem headingLevel={2} title="返品できますか？">到着後 7日以内なら返品可。</AccordionItem>
    </Accordion>
  ),
};

/** Long titles and bodies, 0 / 1 / 100 items; open = which items start open. */
export const Stress = stressStory({
  states: ['default', 'disabled', 'empty'],
  args: { open: 'first' },
  argTypes: { open: { name: '開く項目', control: 'inline-radio', options: ['none', 'first', 'all'] } },
  cases: (a) => {
    const open = a.open === 'none' ? [] : a.open === 'all' ? ['0', '1', '2'] : ['0'];
    const disabled = a.__state === 'disabled';
    const body = (t: string) => (a.__state === 'empty' ? null : t);
    return [
      ...contentCases((t) => (
        <Accordion key={String(a.open)} multiple defaultValue={open}>
          <AccordionItem value="0" title={t} disabled={disabled}>{body(t)}</AccordionItem>
          <AccordionItem value="1" title={S.url} disabled={disabled}>{body(S.id)}</AccordionItem>
          <AccordionItem value="2" title="短い" disabled={disabled}>{body(S.jaWord)}</AccordionItem>
        </Accordion>
      ), ['short', 'ja', 'jaWord']),
      ...countCases((n) => (
        <Accordion>{repeat(n, (i) => <AccordionItem key={i} value={String(i)} title={`項目 ${i + 1}`} disabled={disabled}>本文 {i + 1}</AccordionItem>)}</Accordion>
      )),
    ];
  },
});

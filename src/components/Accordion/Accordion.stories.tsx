import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, AccordionItem } from './Accordion';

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

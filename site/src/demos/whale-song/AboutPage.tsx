import { useEffect, useId, useState, type FormEvent } from 'react';
import { Form } from '@base-ui/react/form';
import { Accordion, AccordionItem } from '@nf/components/Accordion';
import { Button } from '@nf/components/Button';
import { Dialog, DialogClose } from '@nf/components/Dialog';
import { Link } from '@nf/components/Link';
import { Radio, RadioGroup } from '@nf/components/Radio';
import { SectionHeading } from '@nf/components/SectionHeading';
import { TextField } from '@nf/components/TextField';
import { formValues, Summary, useHashAccordion } from '../DemoShell';
import { whalePath } from '../DemoImage';
import { Band, Heading, IntroMedia, PageIntro, wsHref } from './shared';

/* Whale Song — about the foundation: what we do, history, support, questions. */

const amounts = [
  { value: '500', label: '月500円', note: '音響ブイ1基の1日分' },
  { value: '1000', label: '月1,000円', note: '尾びれ写真100枚の照合' },
  { value: '3000', label: '月3,000円', note: '観測船1時間分の燃料' },
];

/** Monthly supporter sign-up. */
function SupportDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const formId = useId();
  const closeId = useId();
  const [sent, setSent] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    if (sent) document.getElementById(closeId)?.focus();
  }, [sent, closeId]);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(formValues(e.currentTarget));
  };
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={sent ? 'ありがとうございます' : 'マンスリーサポーター'}
      description={sent ? '手続きの案内をメールでお送りします。（デモのため、実際には送信されません）' : '毎月の支援額を選んでください。いつでも変更・停止できます。'}
      onOpenChangeComplete={(o) => !o && setSent(null)}
      footer={
        sent ? (
          <DialogClose id={closeId} render={<Button />}>閉じる</DialogClose>
        ) : (
          <>
            <DialogClose render={<Button variant="secondary" />}>やめる</DialogClose>
            <Button type="submit" form={formId}>申し込む</Button>
          </>
        )
      }
    >
      {sent ? (
        <Summary
          title="控え"
          rows={[
            ['支援額', amounts.find((a) => a.value === sent.amount)?.label ?? ''],
            ['お名前', sent.name],
            ['メール', sent.email],
          ]}
        />
      ) : (
        <Form id={formId} className="demo-form" onSubmit={submit}>
          <p className="demo-form__note"><span aria-hidden="true">*</span> は必須</p>
          <RadioGroup label="支援額" name="amount" defaultValue="500">
            {amounts.map((a) => (
              <Radio key={a.value} value={a.value}>
                {a.label}
                <span className="ws-amount__note">{a.note}</span>
              </Radio>
            ))}
          </RadioGroup>
          <TextField label="お名前" name="name" required autoComplete="name" />
          <TextField label="メールアドレス" name="email" type="email" required autoComplete="email" />
        </Form>
      )}
    </Dialog>
  );
}

const history: [string, string][] = [
  ['1998', '小笠原の漁師と研究者の5人で設立。尾びれの写真の台帳を始める'],
  ['2006', '水中マイクで、ザトウクジラの歌の録音を始める'],
  ['2012', 'ウォッチングの船を出す。売上を観測の費用にあてる'],
  ['2021', '太平洋に音響ブイを浮かべ、観測網をつくる'],
  ['2026', '尾びれの照合に、市民の参加を受け付ける'],
];

export function AboutPage() {
  const [supportOpen, setSupportOpen] = useState(false);
  const faq = useHashAccordion(['volunteer', 'report', 'contact']);
  return (
    <>
      <PageIntro label="About" title="鯨の声を、海に返す。" lead="鯨の歌財団は、鯨の声を聴き、記録し、その記録で海を守る、小さな研究の財団です。" />

      <Band zone="epi" page="about" media={<IntroMedia scene="boat" seed={2} caption="仮の図：夕暮れの港に戻る、小さな調査船" />}>
        <section id="mission" className="demo-section ws-mission" aria-labelledby="ws-mission-title">
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 nf-reveal">
              <Heading id="ws-mission-title">聴く、記す、返す。</Heading>
            </div>
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 ws-mission__body nf-reveal">
              <p className="demo-lead">海の中の変化は、目に見えない。けれど、耳には届く。</p>
              <p>私たちは鯨の歌と船の音を記録し、その記録を研究者・海運の会社・漁業の人たちと分け合います。記録は、海の使いかたを決めるときの、鯨の側の声になります。</p>
            </div>
          </div>
        </section>
  
        <section id="history" className="demo-section ws-history" aria-labelledby="ws-history-title">
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 nf-reveal">
              <Heading id="ws-history-title">28年の歩み</Heading>
            </div>
            <ol className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 ws-history__list nf-reveal">
              {history.map(([year, text]) => (
                <li key={year}>
                  <span className="ws-history__year">{year}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Band>

      {/* support */}
      <Band zone="meso" page="about">
        <section id="support" className="demo-section ws-support" aria-labelledby="ws-support-title">
          {/* the deep: a whale's shadow far below */}
          <svg className="ws-deep-whale" viewBox="0 0 360 96" aria-hidden="true" focusable="false">
            <path d={whalePath} fillRule="evenodd" />
          </svg>
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 ws-support__cta nf-reveal">
              <h2 id="ws-support-title" className="ws-support__title">一頭の歌を、<br />百年後の海へ。</h2>
              <p>月500円から、音響ブイ1基の1日分の観測を支えられます。</p>
              <div className="ws-support__actions">
                <Button aria-haspopup="dialog" onClick={() => setSupportOpen(true)}>マンスリーサポーターになる</Button>
                <Link href="#report">寄付金の使いみち</Link>
              </div>
            </div>
          </div>
        </section>
      </Band>
      <SupportDialog open={supportOpen} onOpenChange={setSupportOpen} />

      <Band zone="bathy" page="about">
        <section id="faq" className="demo-section ws-faq" aria-labelledby="ws-about-faq-title">
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 nf-reveal">
              <SectionHeading className="demo-heading-inline" id="ws-about-faq-title" title="財団についての質問" />
              <p className="ws-more"><Link href={wsHref('tours', 'faq')}>乗船についての質問</Link></p>
            </div>
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 nf-reveal">
              <Accordion {...faq}>
                <AccordionItem value="volunteer" id="volunteer" title="ボランティアに参加できますか？">
                  観測船での記録係と、港での受付を募集しています。春と秋に説明会を開きます。
                </AccordionItem>
                <AccordionItem value="report" id="report" title="活動の報告は見られますか？">
                  毎年6月に年次報告を公開しています。観測の記録と、寄付金の使いみちを載せています。
                </AccordionItem>
                <AccordionItem value="contact" id="contact" title="問い合わせ先を教えてください">
                  平日10時から17時まで、事務局が電話とフォームで受け付けています。
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
      </Band>
    </>
  );
}

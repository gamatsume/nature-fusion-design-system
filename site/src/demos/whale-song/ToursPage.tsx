import { useEffect, useState, type FormEvent } from 'react';
import { Accordion, AccordionItem } from '@nf/components/Accordion';
import { ErrorSummary } from '@nf/components/Alert';
import { Button } from '@nf/components/Button';
import { Checkbox } from '@nf/components/Checkbox';
import { Radio, RadioGroup } from '@nf/components/Radio';
import { Select } from '@nf/components/Select';
import { Tabs } from '@nf/components/Tabs';
import { TextField } from '@nf/components/TextField';
import { SectionHeading } from '@nf/components/SectionHeading';
import { DemoImage } from '../DemoImage';
import { Link } from '@nf/components/Link';
import { Summary } from '../DemoShell';
import { Band, datesOf, Heading, IntroMedia, MAX_PER_BOOKING, monthsOf, PageIntro, tours, wsHref, type Area } from './shared';

/* Whale Song — watching: the three seas (Tabs), the booking form, questions before boarding. */

interface Values {
  area: string;
  month: string | null;
  date: string | null;
  slot: string;
  people: string;
  name: string;
  email: string;
  agree: boolean;
  letter: boolean;
}
type Errors = Partial<Record<keyof Values, string>>;
/** Same order as the fields. */
const order: (keyof Values)[] = ['area', 'month', 'date', 'people', 'name', 'email', 'agree'];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.month) e.month = '月を選んでください';
  // the date waits for the month: its field is disabled until then, and a link to it could not take focus
  else if (!v.date) e.date = '日を選んでください';
  const n = Number(v.people);
  if (!v.people.trim() || !Number.isInteger(n) || n < 1 || n > MAX_PER_BOOKING) e.people = `人数を1〜${MAX_PER_BOOKING}の数で入力してください`;
  if (!v.name.trim()) e.name = 'お名前を入力してください';
  if (!v.email.trim()) e.email = 'メールアドレスを入力してください';
  else if (!/^[^\s@]+@[^\s@]+$/.test(v.email)) e.email = 'name@example.com の形で入力してください';
  if (!v.agree) e.agree = '注意事項に同意してください';
  return e;
}

/** Bookings made on this page (receipt numbers). */
let receipts = 0;
const isArea = (v: string): v is Area => tours.some((t) => t.value === v);
const initial = (area: Area): Values => ({ area, month: null, date: null, slot: 'morning', people: '2', name: '', email: '', agree: false, letter: false });

function ReserveForm({ area, onArea }: { area: Area; onArea: (a: Area) => void }) {
  const [values, setValues] = useState<Values>(() => initial(area));
  const [submits, setSubmits] = useState(0);
  const [booked, setBooked] = useState<{ number: string; rows: [string, string][] } | null>(null);
  const [againFocus, setAgain] = useState(false);
  // the area chosen above (tab / link) is the area of the form
  useEffect(() => setValues((v) => (v.area === area ? v : { ...v, area, month: null, date: null })), [area]);
  const errors = submits > 0 ? validate(values) : {};
  const id = (k: keyof Values) => `ws-reserve-${k}`;
  const set = <K extends keyof Values>(k: K, v: Values[K]) => setValues((prev) => ({ ...prev, [k]: v }));
  const list = order.filter((k) => errors[k]).map((k) => ({ id: id(k), message: errors[k] }));
  const tour = tours.find((t) => t.value === values.area)!;
  // all corrected: the next errors wait for the next submit (an ErrorSummary that comes back takes the focus)
  const corrected = submits > 0 && list.length === 0;
  useEffect(() => {
    if (corrected) setSubmits(0);
  }, [corrected]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (Object.keys(validate(values)).length) {
      setSubmits((n) => n + 1);
      return;
    }
    const date = datesOf(values.area).find((d) => d.value === values.date)?.label ?? '';
    const slot = values.slot === 'morning' ? '午前便 8:00' : '午後便 13:00';
    // receipt number: the date and a running number (demo)
    const number = `WS-${(values.date ?? '').replaceAll('-', '').slice(2)}-${String(++receipts).padStart(3, '0')}`;
    setBooked({ number, rows: [['受付番号', number], ['海域', `${tour.label}・${tour.spot}`], ['日付', date], ['便', slot], ['人数', `${Number(values.people)}名`], ['代表者', values.name]] });
    setValues(initial(tour.value));
    setSubmits(0);
  };
  const again = () => {
    setBooked(null);
    setAgain(true);
  };
  // the confirmation takes the form's place: focus its heading. 新しく予約する: back to the first field
  useEffect(() => {
    if (booked) document.getElementById('ws-booked-title')?.focus();
  }, [booked]);
  useEffect(() => {
    if (!booked && againFocus) {
      document.getElementById(id('area'))?.focus();
      setAgain(false);
    }
  }, [booked, againFocus]);

  if (booked)
    return (
      <div className="ws-booked">
        <h3 id="ws-booked-title" className="ws-booked__title" tabIndex={-1}>予約を受け付けました</h3>
        <Summary title="予約の内容" rows={booked.rows} />
        <p className="ws-booked__note">乗船の詳細は、出航の7日前までにメールで送ります。変更・取り消しは出航の7日前まで、受付番号を添えて<Link href={wsHref('about', 'contact')}>事務局</Link>へ。（デモのため送信されません）</p>
        <div>
          <Button variant="secondary" onClick={again}>新しく予約する</Button>
        </div>
      </div>
    );

  return (
    <form className="demo-form ws-reserve__form" noValidate onSubmit={submit}>
      <ErrorSummary errors={list} focusKey={submits} title={`入力を確認してください（${list.length}件）`} />
      <p className="demo-form__note"><span aria-hidden="true">*</span> は必須</p>
      <Select
        id={id('area')}
        label="海域"
        name="area"
        required
        value={values.area}
        onValueChange={(v) => v && isArea(v) && onArea(v)}
        items={tours.map((t) => ({ label: `${t.label}・${t.spot}（${t.season}）`, value: t.value }))}
      />
      {/* a new area / month = choose the date again (key resets the field) */}
      <div className="ws-date">
        <Select
          key={values.area}
          id={id('month')}
          label="月"
          name="month"
          required
          items={monthsOf(values.area)}
          value={values.month}
          onValueChange={(v) => setValues((p) => ({ ...p, month: v, date: null }))}
          error={errors.month}
        />
        <Select
          key={`${values.area}-${values.month}`}
          id={id('date')}
          label="日（土日）"
          name="date"
          required
          disabled={!values.month}
          placeholder={values.month ? '選択してください' : '先に月を選択'}
          items={datesOf(values.area).filter((d) => d.value.startsWith(values.month ?? '-'))}
          value={values.date}
          onValueChange={(v) => set('date', v)}
          error={errors.date}
        />
      </div>
      <p className="ws-date__note">出航の7日前まで予約できます。</p>
      <RadioGroup label="便" name="slot" value={values.slot} onValueChange={(v) => set('slot', String(v))}>
        <Radio value="morning">午前便 8:00</Radio>
        <Radio value="afternoon">午後便 13:00</Radio>
      </RadioGroup>
      <TextField
        id={id('people')}
        label="人数"
        name="people"
        type="number"
        inputMode="numeric"
        min={1}
        max={MAX_PER_BOOKING}
        required
        value={values.people}
        onChange={(e) => set('people', e.currentTarget.value)}
        description={`1回の予約で最大${MAX_PER_BOOKING}名（船の定員は海域ごとに10〜20名）`}
        error={errors.people}
      />
      <TextField id={id('name')} label="代表者のお名前" name="name" required autoComplete="name" value={values.name} onChange={(e) => set('name', e.currentTarget.value)} error={errors.name} />
      <TextField id={id('email')} label="メールアドレス" name="email" type="email" required autoComplete="email" value={values.email} onChange={(e) => set('email', e.currentTarget.value)} error={errors.email} />
      <Checkbox id={id('agree')} required checked={values.agree} onCheckedChange={(c) => set('agree', c)} error={errors.agree}>
        乗船の注意事項（救命胴衣の着用・鯨に100m以内まで近づかない）に同意する
      </Checkbox>
      <Checkbox checked={values.letter} onCheckedChange={(c) => set('letter', c)}>
        海からの便り（月に一度のメール）も受け取る
      </Checkbox>
      <div>
        <Button type="submit">予約する</Button>
      </div>
    </form>
  );
}

export function ToursPage({ hash }: { hash: string }) {
  const [area, setArea] = useState<Area>(tours[0].value);
  // #ogasawara etc. (links from the top page and the catalog) choose the sea
  useEffect(() => {
    const a = hash.replace(/^#/, '');
    if (isArea(a)) setArea(a);
  }, [hash]);
  return (
    <>
      <PageIntro label="Whale watching" title="会いにいく。" lead="三つの海で、季節ごとに船を出しています。売上の一部は、観測の費用になります。" />

      <Band zone="epi" page="tours" media={<IntroMedia scene="cape" caption="仮の図：曇りの朝の海に、遠く鯨の噴気が上がる" />}>
        <section id="seas" className="demo-section ws-watching" aria-labelledby="ws-watching-title">
          {/* targets of #ogasawara / #nemuro / #zamami */}
          {tours.map((t) => (
            <span key={t.value} id={t.value} className="ws-anchor" />
          ))}
          <div className="nf-container">
            <Heading id="ws-watching-title">三つの海</Heading>
            <div className="nf-reveal">
              <Tabs
                aria-label="海域"
                className="ws-tabs"
                value={area}
                onValueChange={(v) => isArea(v) && setArea(v)}
                items={tours.map((t) => ({
                  value: t.value,
                  label: t.label,
                  content: (
                    <div className="nf-grid ws-tour">
                      <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-7">
                        <DemoImage scene={t.scene} ratio="16 / 9" caption={`仮の図：${t.photo}`} meaningful />
                      </div>
                      <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-5 ws-tour__body">
                        <h3 className="ws-tour__title">
                          {t.label}・{t.spot}
                          <span className="ws-tour__pref">{t.pref}</span>
                        </h3>
                        <p>{t.text}</p>
                        <dl className="ws-tour__facts">
                          <div><dt>季節</dt><dd>{t.season}</dd></div>
                          <div><dt>所要</dt><dd>{t.hours}</dd></div>
                          <div><dt>定員</dt><dd>{t.capacity}</dd></div>
                          <div><dt>料金</dt><dd>{t.price}</dd></div>
                        </dl>
                        <Button nativeButton={false} render={<a href="#reserve" />}>{t.label}の便を予約</Button>
                      </div>
                    </div>
                  ),
                }))}
              />
            </div>
          </div>
        </section>
      </Band>

      <Band zone="meso" page="tours">
        <section id="reserve" className="demo-section ws-reserve" aria-labelledby="ws-reserve-title">
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 nf-reveal">
              <SectionHeading className="demo-heading-inline" id="ws-reserve-title" title="乗船を予約" />
              <p>乗船の詳細は、出航の7日前までにメールでお送りします。</p>
            </div>
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 ws-reserve__col">
              <ReserveForm area={area} onArea={setArea} />
            </div>
          </div>
        </section>
      </Band>

      <Band zone="bathy" page="tours">
        <section id="faq" className="demo-section ws-faq" aria-labelledby="ws-faq-title">
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 nf-reveal">
              <SectionHeading className="demo-heading-inline" id="ws-faq-title" title="乗船の前に。" />
            </div>
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 nf-reveal">
              <Accordion>
                <AccordionItem value="faq-1" title="船酔いが心配です">
                  出航前に酔い止めを配っています。座間味便は港から近く、揺れの少ない海域です。
                </AccordionItem>
                <AccordionItem value="faq-2" title="鯨に会えなかったら？">
                  会えなかった場合は、同じシーズン内の便に一度無料で乗船できます。
                </AccordionItem>
                <AccordionItem value="faq-3" title="子どもも乗れますか？">
                  4歳から乗船できます。救命胴衣は子ども用を用意しています。
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
      </Band>
    </>
  );
}

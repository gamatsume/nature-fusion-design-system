import { useState } from 'react';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Sheet, SheetClose } from '@nf/components/Sheet';
import { Tabs } from '@nf/components/Tabs';
import { DemoImage } from '../DemoImage';
import { areaLabel, Band, Heading, IntroMedia, PageIntro, tours, whales, wsHref, type Whale } from './shared';

/* Whale Song — the fluke catalog: filter by sea (Tabs), details in a Sheet. */

const filters = [{ value: 'all', label: 'すべて' }, ...tours.map((t) => ({ value: t.value, label: t.label }))];

function FlukeCard({ whale, onOpen }: { whale: Whale; onOpen: (w: Whale) => void }) {
  return (
    <li className="nf-col-span-2 nf-col-span-tablet-4 nf-col-span-pc-3">
      <Card
        className="ws-fluke"
        title={whale.name}
        meta={whale.id}
        linkRender={<button type="button" aria-haspopup="dialog" onClick={() => onOpen(whale)} />}
        media={<DemoImage scene="fluke" seed={whale.seed} pattern={whale.pattern} caption="仮の図" fill />}
      >
        <p>{whale.areas.map(areaLabel).join('・')}</p>
      </Card>
    </li>
  );
}

export function WhalesPage() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState<Whale | null>(null);
  // the sheet keeps its content while it closes
  const [shown, setShown] = useState<Whale | null>(null);
  const openWhale = (w: Whale) => {
    setShown(w);
    setOpen(w);
  };
  return (
    <>
      <PageIntro title="尾びれの図鑑" lead="尾びれの裏の模様は、一頭ごとに違い、一生変わりません。観測船が再会した鯨を、名前で紹介します。" />

      <Band zone="epi" page="whales" media={<IntroMedia scene="fluke" seed={23} caption="仮の図：深い青の中で、尾びれを見せて潜るクジラ" />}>
        <section id="catalog" className="demo-section ws-catalog" aria-labelledby="ws-catalog-title">
          <div className="nf-container">
            <Heading id="ws-catalog-title" lead={`登録 1,240頭のうち、今季に再会した${whales.length}頭`}>
              海域で探す
            </Heading>
            <Tabs
              aria-label="海域"
              className="ws-tabs"
              value={filter}
              onValueChange={setFilter}
              items={filters.map((f) => {
                const list = f.value === 'all' ? whales : whales.filter((w) => w.areas.includes(f.value as Whale['areas'][number]));
                return {
                  value: f.value,
                  label: (
                    <>
                      {f.label}
                      <span className="ws-count">（{list.length}）</span>
                    </>
                  ),
                  content: (
                    <ul className="nf-grid ws-catalog__list">
                      {list.map((w) => (
                        <FlukeCard key={w.id} whale={w} onOpen={openWhale} />
                      ))}
                    </ul>
                  ),
                };
              })}
            />
          </div>
        </section>
      </Band>

      <Sheet
        open={!!open}
        onOpenChange={(o) => !o && setOpen(null)}
        title={shown?.name ?? ''}
        description={shown?.text}
        footer={
          shown && (
            <>
              <SheetClose render={<Button variant="secondary" />}>閉じる</SheetClose>
              <Button nativeButton={false} render={<a href={wsHref('tours', shown.areas[0])} onClick={() => setOpen(null)} />}>
                {areaLabel(shown.areas[0])}で会う
              </Button>
            </>
          )
        }
      >
        {shown && (
          <div className="ws-fluke-detail">
            <DemoImage scene="fluke" seed={shown.seed} pattern={shown.pattern} ratio="16 / 9" caption={`仮の図：${shown.name}の尾びれ`} meaningful />
            <dl className="ws-facts">
              <div><dt>番号</dt><dd>{shown.id}</dd></div>
              <div><dt>性別</dt><dd>{shown.sex}</dd></div>
              <div><dt>初めての記録</dt><dd>{shown.first}年</dd></div>
              <div><dt>再会</dt><dd>{shown.seen}回</dd></div>
              <div><dt>会える海</dt><dd>{shown.areas.map(areaLabel).join('・')}</dd></div>
            </dl>
            <p className="ws-fluke-detail__mark">見分けかた：{shown.mark}。</p>
          </div>
        )}
      </Sheet>
    </>
  );
}

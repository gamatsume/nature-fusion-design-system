// For scripts/check-focus-scroll.mjs only (not a site page): links, buttons, fields and selects in a page taller than
// the screen, so Tab scrolls each of them to an edge. ?header=site (Header) or app (sticky AppHeader): a stuck bar.
// ?theme= and ?size= (html font-size) are set before the first paint by the check's index.html.
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Accordion, AccordionItem, ToneAction, Banner, Hero, AppHeader, AppHeaderLink, Button, Checkbox, ErrorSummary, Footer, Header, Link, Navigation, Pager, Prose,
  Radio, RadioGroup, Select, Switch, Table, Textarea, TextField, ToggleButton,
} from '../../src';

const header = new URLSearchParams(location.search).get('header');
const area = new URLSearchParams(location.search).get('area');
const n = (count: number) => Array.from({ length: count }, (_, i) => i + 1);

// ?area=<place>: one Textarea between two links, for part 4 (rows, text, in a scroller, auto-resize)
function Area({ place }: { place: string }) {
  const q = new URLSearchParams(location.search);
  const text = q.get('text') === 'long' ? n(30).map((i) => `${i} 行目`).join('\n') : '';
  const area = (
    <>
      <div style={{ height: 900 }} /><Link href="#x" id="before">前のリンク</Link>
      <Textarea id="area" label="本文" rows={Number(q.get('rows'))} defaultValue={text} autoResize={place === 'auto'} maxRows={6} />
      <Link href="#x" id="after">次のリンク</Link><div style={{ height: 900 }} />
    </>
  );
  return <main style={{ padding: '1rem' }}>{place === 'scroller' ? <div id="scroller" style={{ height: '18rem', overflowY: 'auto' }}>{area}</div> : area}<Footer copyright="© Fixture" /></main>;
}

// ?area=head: a Table with controls in its header row (sticky=1: it stays), wider and taller than its region, for part 6
function Head() {
  return (
    <main style={{ padding: '1rem' }}>
      <div style={{ height: 900 }} />
      <Table caption="見出しに操作のある表" stickyHeader={new URLSearchParams(location.search).get('sticky') === '1'} maxHeight="min(22rem, 70dvh)">
        <thead><tr><th>選択</th><th><Button id="sort" variant="secondary">地点 ↑</Button></th>{n(8).map((i) => <th key={i}>観測の項目 {i}</th>)}<th><Button id="last-sort" variant="secondary">水深 ↑</Button></th></tr></thead>
        <tbody>{n(25).map((r) => <tr key={r}><td><Checkbox aria-label={`行 ${r}`} /></td><td>地点 {r}</td>{n(9).map((i) => <td key={i}>値 {i}</td>)}</tr>)}</tbody>
      </Table>
      <div style={{ height: 900 }} /><Footer copyright="© Fixture" />
    </main>
  );
}

// ?area=summary: a form whose submit, below the fields, shows an ErrorSummary of ?count= errors above them, for part 7
function Summary() {
  const [sent, setSent] = useState(0);
  const count = Number(new URLSearchParams(location.search).get('count'));
  return (
    <>
      {header === 'site' && <Header logo={<a href="#top">検査</a>} />}
      {header === 'app' && <AppHeader sticky title="検査" />}
      <main style={{ padding: '1rem' }}>
        <div style={{ height: 300 }} />
        {sent > 0 && <ErrorSummary focusKey={sent} errors={n(count).map((i) => ({ id: `field-${i}`, message: `項目 ${i} の形式を確認してください` }))} />}
        <div style={{ height: 1200 }} />
        <Button id="submit" onClick={() => setSent(sent + 1)}>送る</Button>
      </main>
      <Footer copyright="© Fixture" />
    </>
  );
}

function Page() {
  const [index, setIndex] = useState(2);
  return (
    <>
      {header === 'site' && <Header logo={<a href="#top">検査</a>} navigation={<Navigation items={n(3).map((i) => ({ label: `項目 ${i}`, href: `#item-${i}` }))} />} />}
      {header === 'app' && <AppHeader sticky title="検査" nav={n(3).map((i) => <AppHeaderLink key={i} href={`#item-${i}`}>項目 {i}</AppHeaderLink>)} />}
      <main style={{ padding: '1rem', display: 'grid', gap: '0.75rem', justifyItems: 'start' }}>
        <h1>検査用のページ</h1>
        <ErrorSummary autoFocus={false} errors={[{ id: 'field', message: '名前を入力してください' }, { id: 'agree', message: '同意が必要です' }]} />
        {n(4).map((i) => <Link key={i} href={`#item-${i}`} id={`item-${i}`}>一覧の記事 {i}</Link>)}
        {n(4).map((i) => <Button key={i} id={`button-${i}`} variant={i % 2 ? 'primary' : 'secondary'}>操作 {i}</Button>)}
        <Hero variant="ocean" headingLevel={2} title="海" diveHref="#item-1" diveLabel="下へ" />
        <Banner closable action={<ToneAction>もう一度送る</ToneAction>}>お知らせ</Banner>
        <ToggleButton value="a">切り替え</ToggleButton>
        <TextField label="名前" id="field" />
        <Textarea label="本文" />
        <Select label="海域" items={n(3).map((i) => ({ label: `海域 ${i}`, value: String(i) }))} />
        <Pager labels={n(5).map((i) => `${i} ページ`)} index={index} onIndexChange={setIndex} order="list" />
        <Checkbox id="agree">同意する</Checkbox>
        <RadioGroup label="便" defaultValue="1">{n(2).map((i) => <Radio key={i} value={String(i)}>{i} 便</Radio>)}</RadioGroup>
        <Switch>通知</Switch>
        <Prose><p>本文の中の<a href="#item-1">リンク</a>。</p></Prose>
        <Accordion><AccordionItem id="accordion" title="よくある質問">答え</AccordionItem></Accordion>
        {/* the page's own values: an element selector, and an inline style */}
        <div className="own"><Link href="#item-1" id="own-rule">利用側の CSS の指定</Link></div>
        <Button id="own-inline" style={{ scrollMarginBlock: '30px' }}>利用側の style の指定</Button>
        <div style={{ width: '100%' }}>
          <Table caption="固定の見出し" stickyHeader maxHeight="12rem">
            <thead><tr><th>地点</th></tr></thead>
            <tbody>{n(8).map((i) => <tr key={i}><td><Link href={`#row-${i}`}>地点 {i}</Link></td></tr>)}</tbody>
          </Table>
        </div>
        <Link href="#item-1" id="side-before">横の表の前</Link>
        <div id="side" style={{ width: '100%' }}>
          <Table caption="横に送る表">
            <thead><tr>{n(8).map((i) => <th key={i}>観測の項目 {i}</th>)}</tr></thead>
            <tbody>{n(2).map((r) => <tr key={r}><td><Checkbox aria-label={`行 ${r}`} /></td>{n(7).map((i) => <td key={i}>値 {i}</td>)}</tr>)}</tbody>
          </Table>
        </div>
        {n(3).map((i) => <Link key={i} href={`#item-${i}`}>終わりの記事 {i}</Link>)}
      </main>
      <Footer groups={[{ title: '案内', links: n(6).map((i) => ({ label: `案内 ${i}`, href: `#item-${i}` })) }]} copyright="© Fixture" />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {area === 'head' ? <Head /> : area === 'summary' ? <Summary /> : area ? <Area place={area} /> : <Page />}
  </StrictMode>,
);

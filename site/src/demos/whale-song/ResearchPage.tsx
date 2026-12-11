import { Badge } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Link } from '@nf/components/Link';
import { DemoImage } from '../DemoImage';
import { Band, Heading, IntroMedia, PageIntro, research, wsHref, type Zone } from './shared';

/* Whale Song — research: the three studies in depth (one band each), then the papers at the bottom of the deep band. */

/** Band of each study, in order. */
const studyZones: Zone[] = ['epi', 'meso', 'bathy'];

const details: Record<string, { body: string[]; facts: [string, string][] }> = {
  song: {
    body: [
      '雄たちは同じ海域で同じ歌を歌い、その歌は毎年すこしずつ形を変える。新しい旋律は、一つの群れから海域全体へ数年で広がる。',
      '2014年から2025年までの録音を年ごとに並べ、どの節がいつ現れ、いつ消えたかを記録している。',
    ],
    facts: [['録音', '4,800時間'], ['海域', '小笠原・座間味'], ['担当', '音響研究室']],
  },
  buoy: {
    body: [
      '音響ブイは水深40mに水中マイクを下ろし、24時間、海の音を録り続ける。鯨の声と同時に、船のエンジンの音も記録する。',
      '船の音が大きい日、鯨は歌を短くし、声を高くする。航路と鯨の声の重なりを地図にして、海運の会社と共有している。',
    ],
    facts: [['ブイ', '32基'], ['範囲', '太平洋の北西部'], ['担当', '観測網チーム']],
  },
  catalog: {
    body: [
      '尾びれの裏の白と黒の模様は、一頭ごとに違い、一生変わらない。潜る直前に上がる尾びれを撮り、台帳の写真と照らし合わせる。',
      '1998年から1,240頭を見分けた。同じ個体が根室と小笠原の両方で見つかり、4,000kmの回遊の道すじが分かってきた。',
    ],
    facts: [['個体', '1,240頭'], ['写真', '38,000枚'], ['担当', '個体識別チーム']],
  },
};

const papers = [
  { date: '2026年6月', title: '年次報告 2025：観測の記録と寄付金の使いみち', kind: '報告' },
  { date: '2026年3月', title: '北西太平洋のザトウクジラの歌の変化（2014–2025）', kind: '論文' },
  { date: '2025年11月', title: '船の音と鯨の歌の長さ：音響ブイ32基の記録から', kind: '論文' },
  { date: '2025年8月', title: '尾びれの写真の照合を、市民の手で：参加の手引き', kind: '手引き' },
];

export function ResearchPage() {
  return (
    <>
      <PageIntro label="Research" title={<>聴いて、見分けて、<span className="ws-nobr">追いかける。</span></>} lead="三つの研究で、鯨の暮らしと海の変化を記録しています。" />

      {research.map((r, i) => (
        <Band
          key={r.id}
          zone={studyZones[i]}
          page="research"
          media={i === 0 ? <IntroMedia scene="buoy" caption="仮の図：夜明け前の調査船から、水中マイクを海へ下ろす" /> : undefined}
        >
          <section id={r.id} className="demo-section ws-study" aria-labelledby={`ws-study-${r.id}`} data-side={i % 2 ? 'end' : 'start'}>
            <div className="nf-container nf-grid ws-study__grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-6 ws-study__media nf-reveal">
                <DemoImage scene={r.scene} ratio="16 / 9" caption={r.caption} />
              </div>
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-6 ws-study__body nf-reveal">
                <p className="ws-study__meta">{r.meta}</p>
                <h2 id={`ws-study-${r.id}`} className="ws-study__title">{r.title}</h2>
                {details[r.id].body.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                <dl className="ws-facts">
                  {details[r.id].facts.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                {r.id === 'song' && <p className="ws-more"><Link href={wsHref('', 'listen')}>歌を聴く</Link></p>}
                {r.id === 'catalog' && <p className="ws-more"><Link href={wsHref('whales')}>尾びれの図鑑</Link></p>}
              </div>
            </div>
          </section>
          {i === research.length - 1 && <ResearchFoot />}
        </Band>
      ))}
    </>
  );
}

/** The bottom of the deep band: the papers, then a line about support. */
function ResearchFoot() {
  return (
    <>
      <section id="papers" className="demo-section ws-papers" aria-labelledby="ws-papers-title">
        <div className="nf-container nf-grid">
          <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 nf-reveal">
            <Heading id="ws-papers-title">論文と報告</Heading>
          </div>
          <ul className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 demo-news ws-papers__list nf-reveal">
            {papers.map((p) => (
              <li key={p.title}>
                <p className="demo-news__meta">
                  <time>{p.date}</time>
                  <Badge>{p.kind}</Badge>
                </p>
                <p className="ws-papers__title">{p.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="demo-section ws-band" aria-labelledby="ws-research-support-title">
        <div className="nf-container ws-band__inner nf-reveal">
          <h2 id="ws-research-support-title" className="ws-band__title">観測は、支援で続いています。</h2>
          <Button variant="secondary" nativeButton={false} render={<a href={wsHref('about', 'support')} />}>支援のしかた</Button>
        </div>
      </section>
    </>
  );
}

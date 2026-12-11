import type { CSSProperties } from 'react';
import { AnchorNav } from '@nf/components/AnchorNav';
import { Section } from '@nf/components/Section';
import { Link } from '@nf/components/Link';
import './anchorNav.css';

/* Samples of the Anchor Nav / Section pages: a one-page gallery of Kikyo (Base) and a Kokeniwa page (Moss). */

const kikyo = [
  { key: 'observe', label: '観察', title: '桔梗の青紫', text: '朝の庭で、桔梗の花は深く沈んだ青紫に見える。光は斜め上から差し、影は短い。' },
  { key: 'words', label: '言葉', title: '紺桔梗と、斜めの光', text: '紺桔梗 = 基準の色。光 = 左上から 27deg。暗い面では影を濃くする。' },
  { key: 'tools', label: '道具', title: '暮らしの道具', text: '藍釉の飯碗、藍染の手ぬぐい、栗の木のへら。手に取る道具だけを並べる。' },
  { key: 'visit', label: '見学', title: '工房見学', text: '月に二度、土曜の午後。轆轤の前で、土が器になるまでを見る。予約は前の週の金曜まで。' },
];

/* the horizontal sample: the tools of Kikyo (section names unique on the page) */
const kikyoTools = [
  { key: 'utsuwa', label: '藍釉の器', title: '藍釉の器', text: '信楽の土に、藍の釉。飯碗・片口・豆皿。縁の釉だまりが、器ごとに違う。' },
  { key: 'nuno', label: '藍染と麻の布', title: '藍染と麻', text: '手ぬぐいとランチョンマット。はじめの数回は色落ちする。' },
  { key: 'ki', label: '木と竹の道具', title: '木と竹の道具', text: '栗の木のへら、竹の盛りかご。5年ほどで飴色に変わる。' },
  { key: 'care', label: 'お手入れの手引き', title: 'お手入れの手引き', text: '土ものは使う前に水にくぐらせる。木の道具は洗ったらよく乾かす。' },
  { key: 'repair', label: '金継ぎの受付', title: '金継ぎの受付', text: '受付は工房の店頭のみ。仕上がりまで3か月。' },
];

const gallery: CSSProperties = { display: 'grid', gap: 'var(--nf-space-s)', width: '100%', alignItems: 'start' };
const top = { '--nf-anchor-nav-top': 'var(--site-header-h)' } as CSSProperties;

/** Kikyo gallery: sections with numbers and an anchor nav (auto / horizontal). */
export function AnchorGallerySample({ prefix = 'kikyo', orientation = 'auto' }: { prefix?: string; orientation?: 'auto' | 'horizontal' }) {
  const list = orientation === 'horizontal' ? kikyoTools : kikyo;
  const items = list.map((s) => ({ id: `${prefix}-${s.key}`, label: s.label }));
  const label = orientation === 'horizontal' ? 'Kikyo の道具の目次' : 'Kikyo の目次';
  return (
    <div className="doc-anchor-gallery" data-sample-toc data-orientation={orientation} style={{ ...gallery, ...top }}>
      <AnchorNav items={items} title="Kikyo" label={label} orientation={orientation} />
      <div className="doc-anchor-gallery__body">
        {list.map((s, i) => (
          // eyebrow only when the title does not already name the section (WRITING_RULES「見出しの組」)
          <Section key={s.key} id={`${prefix}-${s.key}`} number={String(i + 1).padStart(2, '0')} eyebrow={s.title.includes(s.label) || s.label.includes(s.title) ? undefined : s.label} title={s.title} spacing="l">
            <p style={{ margin: 0, maxWidth: '36em' }}>{s.text}</p>
          </Section>
        ))}
      </div>
    </div>
  );
}

/** One Section of the gallery. */
const sectionSamples = {
  tools: { n: '03', eyebrow: '道具', title: '暮らしの道具', lead: '器・布・木と竹。', text: '藍釉の飯碗、藍染の手ぬぐい、栗の木のへら。' },
  visit: { n: '04', eyebrow: '見学', title: '工房見学', lead: '月に二度、土曜の午後。', text: '轆轤の前で、土が器になるまでを見る。' },
  moss: { n: '02', eyebrow: '手入れ', title: '苔の手入れ', lead: '朝の霧吹きと、半日の日差し。', text: '杉苔は乾くと葉を閉じる。霧吹きで開く。' },
};

/** One Section (sample: tools / visit / moss; each title once per page). `titleOnly`: no eyebrow, no lead. */
export function SectionSample({
  sample = 'tools',
  spacing = 'xl',
  number = true,
  actions,
  titleOnly,
}: { sample?: keyof typeof sectionSamples; spacing?: 'l' | 'xl'; number?: boolean; actions?: boolean; titleOnly?: boolean }) {
  const c = sectionSamples[sample];
  return (
    <div style={{ width: '100%' }}>
      <Section
        id={`sample-section-${sample}`}
        number={number ? c.n : undefined}
        eyebrow={titleOnly ? undefined : c.eyebrow}
        title={c.title}
        lead={titleOnly ? undefined : c.lead}
        actions={actions ? <Link href="/demos/kikyo#tools">すべて見る</Link> : undefined}
        spacing={spacing}
      >
        <p style={{ margin: 0 }}>{c.text}</p>
      </Section>
    </div>
  );
}

const kokeniwa = [
  { key: 'log', label: '記録', title: '水やりの記録', text: '12日続けて記録。最後は今朝 7:40。' },
  { key: 'plan', label: '予定', title: '今週の予定', text: '土曜：苔玉の植え替え。日曜：霧吹きの掃除。' },
  { key: 'memo', label: 'メモ', title: 'メモ', text: '杉苔の先が茶色い。日差しを半日に減らす。' },
];

/** Kokeniwa (Moss): horizontal anchor nav over dense sections. */
export function AnchorMossSample() {
  const items = kokeniwa.map((s) => ({ id: `moss-${s.key}`, label: s.label }));
  return (
    <div className="doc-anchor-gallery" data-sample-toc style={{ ...gallery, ...top, gap: 0 }}>
      <AnchorNav items={items} label="Kokeniwa の目次" orientation="horizontal" />
      <div className="doc-anchor-gallery__body">
        {kokeniwa.map((s) => (
          <Section key={s.key} id={`moss-${s.key}`} title={s.title} level={3} spacing="l">
            <p style={{ margin: 0 }}>{s.text}</p>
          </Section>
        ))}
      </div>
    </div>
  );
}

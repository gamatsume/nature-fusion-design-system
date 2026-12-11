import type { ReactNode } from 'react';
import { ThemeEffect } from '@nf/effects';
import { Hero } from '@nf/components/Hero';
import { SectionHeading } from '@nf/components/SectionHeading';
import { DepthSection } from '@nf/components/DepthSection';
import type { DepthGaugeItem } from '@nf/components/DepthGauge';
import { DemoImage, type DemoScene, type FlukePattern } from '../DemoImage';
import { seasonDates } from '../DemoShell';

/* Whale Song: pages, data and small parts shared by the pages. */

/** Router path of the site's top page. */
export const WS_ROOT = '/demos/whale-song';
/** Site base of the build (SITE_BASE), without the trailing slash. */
const BASE = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
/** href of a Whale Song page (with the site base): wsHref('research', 'song') → /demos/whale-song/research#song. */
export const wsHref = (page = '', hash = '') => `${BASE}${WS_ROOT}${page ? `/${page}` : ''}${hash ? `#${hash}` : ''}`;
/** Router path of an href (the site base removed), or null when it is not a Whale Song page. */
export function wsPath(pathname: string) {
  const path = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  const clean = path.replace(/\/+$/, '') || '/';
  return clean === WS_ROOT || clean.startsWith(`${WS_ROOT}/`) ? clean : null;
}

export type WsPage = 'top' | 'research' | 'whales' | 'tours' | 'about';
export const pages: { page: WsPage; slug: string; label: string; title: string }[] = [
  { page: 'top', slug: '', label: 'トップ', title: 'Whale Song 鯨の歌財団' },
  { page: 'research', slug: 'research', label: '研究', title: '研究｜Whale Song 鯨の歌財団' },
  { page: 'whales', slug: 'whales', label: '尾びれの図鑑', title: '尾びれの図鑑｜Whale Song 鯨の歌財団' },
  { page: 'tours', slug: 'tours', label: 'ウォッチング', title: 'ウォッチング｜Whale Song 鯨の歌財団' },
  { page: 'about', slug: 'about', label: '財団について', title: '財団について｜Whale Song 鯨の歌財団' },
];
/** Page of a router path (unknown sub-paths fall back to the top). */
export const pageOf = (path: string): WsPage => pages.find((p) => p.slug && path === `${WS_ROOT}/${p.slug}`)?.page ?? 'top';

/** Section heading: Japanese title, with a small English label only when the title does not name the topic. */
export function Heading({ id, label, children, more, lead }: { id: string; label?: string; children: ReactNode; more?: ReactNode; lead?: ReactNode }) {
  return <SectionHeading className="demo-heading nf-reveal" id={id} eyebrow={label} title={children} actions={more} lead={lead} />;
}

/* ---------- the dive: bands of depth (DepthSection), listed by the DepthGauge ---------- */

export type Zone = 'surface' | 'epi' | 'meso' | 'bathy';
/** The surface (the Hero) and the bands below it: id, name, depth at the top (m). */
export const zones: Record<Zone, DepthGaugeItem> = {
  surface: { id: 'ws-surface', label: '水面', depth: 0 },
  epi: { id: 'ws-epi', label: '表層', depth: 100 },
  meso: { id: 'ws-meso', label: '中深層', depth: 400 },
  bathy: { id: 'ws-bathy', label: '深層', depth: 1000 },
};
/** Bands of each page, top to bottom (the gauge's links). */
export const pageZones: Record<WsPage, Zone[]> = {
  top: ['surface', 'epi', 'meso', 'bathy'],
  research: ['surface', 'epi', 'meso', 'bathy'],
  whales: ['surface', 'epi'],
  tours: ['surface', 'epi', 'meso', 'bathy'],
  about: ['surface', 'epi', 'meso', 'bathy'],
};

/**
 * One band of the dive: darker toward the next band's depth (the last one stays at its own).
 * The top page dives one screen a band; the sub-pages hold one study or one topic a band: as tall as their content
 * (no empty water under a short band).
 */
export function Band({ zone, page, media, children }: { zone: Zone; page: WsPage; media?: ReactNode; children: ReactNode }) {
  const list = pageZones[page];
  const next = list[list.indexOf(zone) + 1];
  const z = zones[zone];
  return (
    <DepthSection id={z.id} depth={z.depth} to={next ? zones[next].depth : z.depth} label={z.label} media={media} size={page === 'top' ? 'screen' : 'content'}>
      {children}
    </DepthSection>
  );
}

/** Top of a sub-page: the surface (Hero ocean, the Effect fainter); the dive link goes to the first band. */
export function PageIntro({ label, title, lead }: { label?: string; title: ReactNode; lead: ReactNode }) {
  return <Hero id={zones.surface.id} className="ws-intro" eyebrow={label} title={title} lead={lead} effect={<ThemeEffect />} diveHref={`#${zones.epi.id}`} />;
}

/** The sub-page's wide picture, behind its first band (decorative). */
export function IntroMedia({ scene, seed, caption }: { scene: DemoScene; seed?: number; caption: string }) {
  return <DemoImage className="ws-intro__image" scene={scene} seed={seed} focus="xMidYMid" caption={caption} fill />;
}

/* ---------- content ---------- */

export const research: { id: string; title: string; meta: string; text: string; scene: DemoScene; caption: string }[] = [
  { id: 'song', title: 'ザトウクジラの歌は、毎年すこし変わる', meta: '音響研究｜2019–', text: '小笠原で録った12年分の歌から、流行のように広がる旋律を追う。', scene: 'song', caption: '仮の図：年ごとの歌のスペクトログラム' },
  { id: 'buoy', title: '海に浮かぶ32の耳', meta: '観測網｜2021–', text: '太平洋に浮かべた音響ブイで、鯨の声と船の音を同時に聴く。', scene: 'buoy', caption: '仮の図：音響ブイ' },
  { id: 'catalog', title: '尾びれは、指紋になる', meta: '個体識別｜1998–', text: '尾びれの模様から1,240頭を見分け、回遊の道すじを描く。', scene: 'catalog', caption: '仮の図：尾びれの識別台帳' },
];

export type Area = 'ogasawara' | 'nemuro' | 'zamami';

export interface Whale {
  id: string;
  name: string;
  text: string;
  seed: number;
  sex: '雌' | '雄' | '不明';
  first: number;
  /** Times met again (photographed) since the first record. */
  seen: number;
  areas: Area[];
  /** The marks on the underside of the fluke, in words. */
  mark: string;
  /** The same marks, drawn (placeholder). */
  pattern: FlukePattern;
}

export const whales: Whale[] = [
  { id: 'No.042', name: 'ルリ', text: '28年前に初めて記録された雌。今年は子連れ。', seed: 2, sex: '雌', first: 1998, seen: 61, areas: ['ogasawara', 'zamami'], mark: '裏側の白い模様の中に、黒い斑が3つある', pattern: 'spots' },
  { id: 'No.317', name: 'ウタ', text: 'いちばん長く歌う雄。最長の記録は22時間。', seed: 5, sex: '雄', first: 2006, seen: 44, areas: ['ogasawara'], mark: 'ほとんど黒く、縁に白い線がある', pattern: 'rim' },
  { id: 'No.588', name: 'カイ', text: '根室と小笠原を往復する、4,000kmの旅人。', seed: 7, sex: '雄', first: 2011, seen: 23, areas: ['ogasawara', 'nemuro'], mark: '白地に、シャチの歯の傷が平行に走る', pattern: 'scars' },
  { id: 'No.903', name: 'シズク', text: '昨年生まれた子鯨。尾びれの白い点が目印。', seed: 11, sex: '不明', first: 2025, seen: 6, areas: ['ogasawara'], mark: '小さな尾びれ。黒地に白い点が1つ', pattern: 'dot' },
  { id: 'No.126', name: 'ナギ', text: '座間味の湾で毎年冬を越す雌。母はルリ。', seed: 3, sex: '雌', first: 2004, seen: 38, areas: ['zamami'], mark: '左半分が白く、右半分が黒い', pattern: 'half' },
  { id: 'No.471', name: 'ソラ', text: '知床で尾びれを上げて潜る雄。潜水は40分を超える。', seed: 13, sex: '雄', first: 2015, seen: 17, areas: ['nemuro'], mark: '縁がぎざぎざに欠け、中央に白い筋が1本ある', pattern: 'notched' },
  { id: 'No.655', name: 'ミオ', text: '座間味から小笠原へ、ひと冬で渡った雌。', seed: 17, sex: '雌', first: 2017, seen: 12, areas: ['zamami', 'ogasawara'], mark: '白地に、細かな黒い点が散らばる', pattern: 'speckled' },
  { id: 'No.812', name: 'ハヤテ', text: '群れの先頭を泳ぐ若い雄。跳ねる回数がいちばん多い。', seed: 19, sex: '雄', first: 2021, seen: 9, areas: ['nemuro', 'ogasawara'], mark: '黒地の両端に、白い三日月の形がある', pattern: 'crescents' },
];

export const tours: {
  value: Area; label: string; spot: string; pref: string; season: string; text: string; scene: DemoScene; photo: string;
  hours: string; capacity: string; price: string; months: number[];
}[] = [
  { value: 'ogasawara', label: '小笠原', spot: '父島', pref: '東京都', season: '2月〜4月', text: '繁殖のために南下したザトウクジラ。親子の姿と、海中マイクで歌を聴けます。', scene: 'calf', photo: '小笠原の海で、母クジラの下を泳ぐ子クジラ', hours: '約3時間', capacity: '12名', price: '¥9,800〜', months: [2, 3, 4] },
  { value: 'nemuro', label: '根室', spot: '羅臼', pref: '北海道', season: '7月〜9月', text: '知床の海で、マッコウクジラとシャチ。深く潜る前の尾びれが見どころです。', scene: 'cape', photo: '知床の山を背に、尾びれを上げて潜るマッコウクジラ', hours: '約2時間30分', capacity: '20名', price: '¥8,800〜', months: [7, 8, 9] },
  { value: 'zamami', label: '座間味', spot: '座間味島', pref: '沖縄県', season: '1月〜3月', text: '港から30分。島の展望台から群れを探し、船で近づきます。', scene: 'boat', photo: '島の展望台から見下ろす、群れに近づく小さな船', hours: '約2時間', capacity: '10名', price: '¥6,600〜', months: [1, 2, 3] },
];
export const areaLabel = (a: string) => tours.find((t) => t.value === a)?.label ?? '';

/** Bookable dates of a tour: every weekend of its (next) season, 8 days ahead or later (details are sent 7 days before). */
export const datesOf = (area: string) => seasonDates(tours.find((t) => t.value === area)?.months ?? [], 60);
/** The season's months that still have dates, e.g. [{ value: '2027-02', label: '2027年2月' }]. */
export const monthsOf = (area: string) =>
  [...new Map(datesOf(area).map((d) => [d.value.slice(0, 7), `${Number(d.value.slice(0, 4))}年${Number(d.value.slice(5, 7))}月`])).entries()].map(
    ([value, label]) => ({ value, label }),
  );
/** Most people in one booking (each boat holds 10–20). */
export const MAX_PER_BOOKING = 6;

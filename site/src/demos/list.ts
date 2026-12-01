import type { ThemeName } from '@nf/tokens';

export interface DemoEntry {
  slug: string;
  name: string;
  nameJa: string;
  theme: ThemeName;
  site: string;
}

export const demos: DemoEntry[] = [
  { slug: 'kikyo', name: 'Kikyo', nameJa: '桔梗', theme: 'base', site: '工芸・暮らしの道具のブランドサイト' },
  { slug: 'whale-song', name: 'Whale Song', nameJa: '鯨の歌', theme: 'ocean', site: '海洋研究・ホエールウォッチングの財団サイト' },
  { slug: 'hidamari', name: 'Hidamari', nameJa: '陽だまり', theme: 'base', site: 'デザインシステムを1ページでたどる見本帖' },
  { slug: 'kokeniwa', name: 'Kokeniwa', nameJa: '苔庭の手帳', theme: 'moss', site: '個人のダッシュボード' },
];

import { createElement, lazy, type ComponentType } from 'react';
import type { ThemeName } from '@nf/tokens';
import type { DemoLayout } from './DemoLoading';

export interface DemoEntry {
  slug: DemoLayout;
  name: string;
  nameJa: string;
  theme: ThemeName;
  site: string;
  /** One line on the thumbnail while it loads (the scene of the theme). */
  scene: string;
  /** The demo's chunk: loaded before the transition into it (Page then renders at once, without its loading screen). */
  load: () => Promise<unknown>;
  /** The route's page: lazy until the chunk is in hand, then the demo itself (no Suspense on the first render). */
  Page: ComponentType;
}

/**
 * A lazy page that can be loaded ahead. React.lazy suspends on its first render even when the module is already
 * loaded; once load() has resolved, Page renders the module's component directly, so the view transition's update
 * shows the demo and not its loading screen.
 */
function preloadable(importer: () => Promise<{ default: ComponentType }>) {
  let Loaded: ComponentType | null = null;
  let pending: Promise<{ default: ComponentType }> | null = null;
  const load = () =>
    (pending ??= importer().then(
      (m) => ((Loaded = m.default), m),
      (e: unknown) => ((pending = null), Promise.reject(e)),
    ));
  const Lazy = lazy(load);
  const Page = () => createElement(Loaded ?? Lazy);
  return { load, Page };
}

export const demos: DemoEntry[] = [
  { slug: 'kikyo', name: 'Kikyo', nameJa: '桔梗', theme: 'base', site: '工芸・暮らしの道具のブランドサイト', scene: '木漏れ日が、工房の棚に落ちる。', ...preloadable(() => import('./Kikyo')) },
  { slug: 'whale-song', name: 'Whale Song', nameJa: '鯨の歌', theme: 'ocean', site: '海洋研究・ホエールウォッチングの財団サイト', scene: '冷たい海の底から、歌がのぼる。', ...preloadable(() => import('./WhaleSong')) },
  { slug: 'hidamari', name: 'Hidamari', nameJa: '陽だまり', theme: 'base', site: 'デザインシステムを1ページでたどる見本帖', scene: '陽だまりに、見本帖をひらく。', ...preloadable(() => import('./Hidamari')) },
  { slug: 'kokeniwa', name: 'Kokeniwa', nameJa: '苔庭の手帳', theme: 'moss', site: '個人のダッシュボード', scene: '苔の上に、きょうの雫が集まる。', ...preloadable(() => import('./Kokeniwa')) },
  { slug: 'asagiri', name: 'Asagiri', nameJa: '朝霧', theme: 'mist', site: '石庭の小さな美術館', scene: '霧の庭で、手前の石から見えてくる。', ...preloadable(() => import('./Asagiri')) },
];

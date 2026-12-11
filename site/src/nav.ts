import type { ComponentType } from 'react';
import type { MDXProps } from 'mdx/types';

type Loader = () => Promise<{ default: ComponentType<MDXProps>; frontmatter?: Partial<PageMeta> }>;

export interface Page {
  /** Full URL path, e.g. `/components/button`. Kept stable: links from outside point here. */
  path: string;
  title: string;
  load: Loader;
}

export interface Group {
  /** Shown above the pages in the sidebar. Omit for a section with a single group. */
  label?: string;
  pages: Page[];
}

export interface Section {
  id: string;
  label: string;
  description: string;
  groups: Group[];
}

/**
 * Site map, in the order of the hierarchy (principles → Style → icons → Effects → Components → Themes → Demos / Assets, Guidelines).
 * Demos and Playground are not docs sections (see Layout.tsx). Add a page = add an .mdx file + one line here.
 * A page's URL does not have to start with its section id (Dashboard pages live under Components but keep /dashboard/*).
 */
export const sections: Section[] = [
  {
    id: 'principles',
    label: 'Principles',
    description: 'デザイン原則',
    groups: [
      {
        pages: [
          { path: '/principles/overview', title: 'Overview', load: () => import('./pages/principles/overview.mdx') },
          { path: '/principles/about', title: 'About', load: () => import('./pages/principles/about.mdx') },
          { path: '/principles/getting-started', title: 'Getting started', load: () => import('./pages/principles/getting-started.mdx') },
          { path: '/principles/accessibility', title: 'Accessibility', load: () => import('./pages/principles/accessibility.mdx') },
          { path: '/principles/changelog', title: 'Changelog', load: () => import('./pages/principles/changelog.mdx') },
        ],
      },
    ],
  },
  {
    id: 'styles',
    label: 'Style',
    description: '色・文字・形・動き',
    groups: [
      {
        pages: [
          { path: '/styles/color', title: 'Color', load: () => import('./pages/styles/color.mdx') },
          { path: '/styles/typography', title: 'Typography', load: () => import('./pages/styles/typography.mdx') },
          { path: '/styles/dimension', title: 'Dimension', load: () => import('./pages/styles/dimension.mdx') },
          { path: '/styles/rhythm', title: 'Rhythm', load: () => import('./pages/styles/rhythm.mdx') },
          { path: '/styles/shape', title: 'Shape', load: () => import('./pages/styles/shape.mdx') },
          { path: '/styles/light', title: 'Light', load: () => import('./pages/styles/light.mdx') },
          { path: '/styles/material', title: 'Material', load: () => import('./pages/styles/material.mdx') },
          { path: '/styles/motion', title: 'Motion', load: () => import('./pages/styles/motion.mdx') },
          { path: '/styles/grid', title: 'Grid', load: () => import('./pages/styles/grid.mdx') },
          { path: '/styles/breakpoints', title: 'Breakpoints', load: () => import('./pages/styles/breakpoints.mdx') },
        ],
      },
    ],
  },
  {
    id: 'icons',
    label: 'Icons',
    description: '線のアイコン',
    groups: [{ pages: [{ path: '/assets/icons', title: 'Icons', load: () => import('./pages/assets/icons.mdx') }] }],
  },
  {
    id: 'effects',
    label: 'Effects',
    description: '自然の動きの装飾',
    groups: [
      {
        pages: [
          { path: '/effects/overview', title: 'Overview', load: () => import('./pages/effects/overview.mdx') },
        ],
      },
      {
        label: '仕組み（プリミティブ）',
        pages: [
          { path: '/effects/pointer-follow', title: 'pointerFollow', load: () => import('./pages/effects/pointer-follow.mdx') },
          { path: '/effects/particle-field', title: 'particleField', load: () => import('./pages/effects/particle-field.mdx') },
          { path: '/effects/pointer-ripple', title: 'pointerRipple', load: () => import('./pages/effects/pointer-ripple.mdx') },
          { path: '/effects/ambient-timer', title: 'ambientTimer', load: () => import('./pages/effects/ambient-timer.mdx') },
          { path: '/effects/displacement-field', title: 'displacementField', load: () => import('./pages/effects/displacement-field.mdx') },
          { path: '/effects/webgl-field', title: 'webglField', load: () => import('./pages/effects/webgl-field.mdx') },
        ],
      },
      {
        label: 'Effect',
        pages: [
          { path: '/effects/noctiluca', title: 'Noctiluca', load: () => import('./pages/effects/noctiluca.mdx') },
          { path: '/effects/komorebi', title: 'Komorebi', load: () => import('./pages/effects/komorebi.mdx') },
          { path: '/effects/inazuma', title: 'Inazuma', load: () => import('./pages/effects/inazuma.mdx') },
          { path: '/effects/yuki', title: 'Yuki', load: () => import('./pages/effects/yuki.mdx') },
          { path: '/effects/shigure', title: 'Shigure', load: () => import('./pages/effects/shigure.mdx') },
          { path: '/effects/hotaru', title: 'Hotaru', load: () => import('./pages/effects/hotaru.mdx') },
          { path: '/effects/hanafubuki', title: 'Hanafubuki', load: () => import('./pages/effects/hanafubuki.mdx') },
          { path: '/effects/kagerou', title: 'Kagerou', load: () => import('./pages/effects/kagerou.mdx') },
          { path: '/effects/deep-water', title: 'DeepWater', load: () => import('./pages/effects/deep-water.mdx') },
        ],
      },
      {
        label: '文字・画像',
        pages: [{ path: '/effects/material', title: '素材の Effect', load: () => import('./pages/effects/material.mdx') }],
      },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    description: '画面の部品',
    groups: [
      {
        label: 'サイト用',
        pages: [
          { path: '/components/overview', title: 'Overview', load: () => import('./pages/components/overview.mdx') },
          { path: '/components/button', title: 'Button', load: () => import('./pages/components/button.mdx') },
          { path: '/components/toggle-button', title: 'Toggle Button', load: () => import('./pages/components/toggle-button.mdx') },
          { path: '/components/link', title: 'Link', load: () => import('./pages/components/link.mdx') },
          { path: '/components/text-field', title: 'Text Field', load: () => import('./pages/components/text-field.mdx') },
          { path: '/components/textarea', title: 'Textarea', load: () => import('./pages/components/textarea.mdx') },
          { path: '/components/checkbox', title: 'Checkbox', load: () => import('./pages/components/checkbox.mdx') },
          { path: '/components/switch', title: 'Switch', load: () => import('./pages/components/switch.mdx') },
          { path: '/components/radio-group', title: 'Radio Group', load: () => import('./pages/components/radio-group.mdx') },
          { path: '/components/select', title: 'Select', load: () => import('./pages/components/select.mdx') },
          { path: '/components/calendar', title: 'Calendar', load: () => import('./pages/components/calendar.mdx') },
          { path: '/components/accordion', title: 'Accordion', load: () => import('./pages/components/accordion.mdx') },
          { path: '/components/tabs', title: 'Tabs', load: () => import('./pages/components/tabs.mdx') },
          { path: '/components/dialog', title: 'Dialog', load: () => import('./pages/components/dialog.mdx') },
          { path: '/components/sheet', title: 'Sheet', load: () => import('./pages/components/sheet.mdx') },
          { path: '/components/tooltip', title: 'Tooltip', load: () => import('./pages/components/tooltip.mdx') },
          { path: '/components/alert', title: 'Alert', load: () => import('./pages/components/alert.mdx') },
          { path: '/components/banner', title: 'Banner', load: () => import('./pages/components/banner.mdx') },
          { path: '/components/toast', title: 'Toast', load: () => import('./pages/components/toast.mdx') },
          { path: '/components/header', title: 'Header', load: () => import('./pages/components/header.mdx') },
          { path: '/components/footer', title: 'Footer', load: () => import('./pages/components/footer.mdx') },
          { path: '/components/hero', title: 'Hero', load: () => import('./pages/components/hero.mdx') },
          { path: '/components/section-heading', title: 'Section Heading', load: () => import('./pages/components/section-heading.mdx') },
          { path: '/components/section', title: 'Section', load: () => import('./pages/components/section.mdx') },
          { path: '/components/stack', title: 'Stack', load: () => import('./pages/components/stack.mdx') },
          { path: '/components/anchor-nav', title: 'Anchor Nav', load: () => import('./pages/components/anchor-nav.mdx') },
          { path: '/components/media', title: 'Media', load: () => import('./pages/components/media.mdx') },
          { path: '/components/card', title: 'Card', load: () => import('./pages/components/card.mdx') },
          { path: '/components/carousel', title: 'Carousel', load: () => import('./pages/components/carousel.mdx') },
          { path: '/components/reveal', title: 'Reveal', load: () => import('./pages/components/reveal.mdx') },
          { path: '/components/utakata', title: 'Utakata', load: () => import('./pages/components/utakata.mdx') },
          { path: '/components/motion-pause-toggle', title: 'Motion Pause Toggle', load: () => import('./pages/components/motion-pause-toggle.mdx') },
        ],
      },
      {
        label: 'ダッシュボード用',
        pages: [
          { path: '/dashboard/overview', title: 'Overview', load: () => import('./pages/dashboard/overview.mdx') },
          { path: '/dashboard/app-header', title: 'App Header', load: () => import('./pages/dashboard/app-header.mdx') },
          { path: '/dashboard/app-shell', title: 'App Shell', load: () => import('./pages/dashboard/app-shell.mdx') },
          { path: '/dashboard/nav-rail', title: 'Nav Rail', load: () => import('./pages/dashboard/nav-rail.mdx') },
          { path: '/dashboard/status-bar', title: 'Status Bar', load: () => import('./pages/dashboard/status-bar.mdx') },
          { path: '/dashboard/mode-toggle', title: 'Mode Toggle', load: () => import('./pages/dashboard/mode-toggle.mdx') },
          { path: '/dashboard/panel', title: 'Panel', load: () => import('./pages/dashboard/panel.mdx') },
          { path: '/dashboard/dashboard-grid', title: 'Dashboard Grid', load: () => import('./pages/dashboard/dashboard-grid.mdx') },
          { path: '/dashboard/pager', title: 'Pager', load: () => import('./pages/dashboard/pager.mdx') },
          { path: '/dashboard/badge', title: 'Badge / Tag', load: () => import('./pages/dashboard/badge.mdx') },
          { path: '/dashboard/table', title: 'Table', load: () => import('./pages/dashboard/table.mdx') },
          { path: '/dashboard/date-grid', title: 'Date Grid', load: () => import('./pages/dashboard/date-grid.mdx') },
          { path: '/dashboard/activity-grid', title: 'Activity Grid', load: () => import('./pages/dashboard/activity-grid.mdx') },
          { path: '/dashboard/chart', title: 'Bar Chart / Sparkline', load: () => import('./pages/dashboard/chart.mdx') },
          { path: '/dashboard/stat', title: 'Stat', load: () => import('./pages/dashboard/stat.mdx') },
          { path: '/dashboard/empty-state', title: 'Empty State', load: () => import('./pages/dashboard/empty-state.mdx') },
          { path: '/dashboard/meta-line', title: 'Meta Line', load: () => import('./pages/dashboard/meta-line.mdx') },
          { path: '/dashboard/checklist', title: 'Checklist', load: () => import('./pages/dashboard/checklist.mdx') },
          { path: '/dashboard/prose', title: 'Prose', load: () => import('./pages/dashboard/prose.mdx') },
        ],
      },
      {
        label: 'Ocean 用',
        pages: [
          { path: '/ocean/depth-section', title: 'Depth Section', load: () => import('./pages/ocean/depth-section.mdx') },
          { path: '/ocean/depth-gauge', title: 'Depth Gauge', load: () => import('./pages/ocean/depth-gauge.mdx') },
        ],
      },
      {
        label: 'Mist 用',
        pages: [
          { path: '/components/kasumi', title: 'Kasumi', load: () => import('./pages/components/kasumi.mdx') },
          { path: '/components/kirie', title: 'Kirie', load: () => import('./pages/components/kirie.mdx') },
          { path: '/components/kiribare', title: 'Kiribare', load: () => import('./pages/components/kiribare.mdx') },
        ],
      },
    ],
  },
  {
    id: 'themes',
    label: 'Themes',
    description: '情景ごとの Theme',
    groups: [
      {
        pages: [
          { path: '/themes/overview', title: 'Overview', load: () => import('./pages/themes/overview.mdx') },
          { path: '/themes/base', title: 'Base', load: () => import('./pages/themes/base.mdx') },
          { path: '/themes/ocean', title: 'Ocean', load: () => import('./pages/themes/ocean.mdx') },
          { path: '/themes/moss', title: 'Moss', load: () => import('./pages/themes/moss.mdx') },
          { path: '/themes/mist', title: 'Mist', load: () => import('./pages/themes/mist.mdx') },
        ],
      },
    ],
  },
  {
    id: 'assets',
    label: 'Assets',
    description: 'ロゴ',
    groups: [{ pages: [{ path: '/assets/logo', title: 'Logo', load: () => import('./pages/assets/logo.mdx') }] }],
  },
  {
    id: 'guidelines',
    label: 'Guidelines',
    description: '導入と連携',
    groups: [{ pages: [{ path: '/guides/tailwind', title: 'Tailwind で使う', load: () => import('./pages/guides/tailwind.mdx') }, { path: '/guides/forms', title: 'フォームのエラー', load: () => import('./pages/guides/forms.mdx') }, { path: '/guides/page-layout', title: 'ページの組み', load: () => import('./pages/guides/page-layout.mdx') }, { path: '/guides/ai', title: 'AI で使う', load: () => import('./pages/guides/ai.mdx') }] }],
  },
];

/** Every docs page, in nav order. */
export const pages: Page[] = sections.flatMap((s) => s.groups.flatMap((g) => g.pages));

/** First page of a section (the bar link). */
export const sectionHome = (s: Section) => s.groups[0].pages[0].path;

/** The section a docs path belongs to. */
export const sectionOf = (pathname: string) => sections.find((s) => s.groups.some((g) => g.pages.some((p) => p.path === pathname)));

/** Bar position of Demos: after Themes. */
export const DEMOS_AFTER = 'themes';

/**
 * Paths that are not pages: section indexes and old URLs. Search and hash are kept.
 * Old URLs stay here so links from outside (handoff notes, guides, bookmarks) keep working.
 */
export const redirects: Record<string, string> = {
  ...Object.fromEntries(sections.map((s) => [`/${s.id}`, sectionHome(s)])),
  // section indexes of URL prefixes that are no longer section ids
  '/dashboard': '/dashboard/overview',
  '/ocean': '/ocean/depth-section',
  '/guides': '/guides/tailwind',
  // Spacing and Size became Dimension (V2-01)
  '/styles/spacing': '/styles/dimension',
  '/styles/size': '/styles/dimension',
  // Theme Stone became Mist (2026-12-10)
  '/themes/stone': '/themes/mist',
};

/** Headings that moved or were renamed: `old path#id` → `new path#id` (or a page). Search is kept. */
export const anchorRedirects: Record<string, string> = {
  '/assets/icons#3つの-theme': '/assets/icons#4つの-theme',
  '/components/overview#インストール': '/principles/getting-started#入れ方',
  '/components/overview#原則': '/components/overview',
  '/styles/motion#light': '/styles/light#light',
  '/guides/tailwind#注意': '/guides/tailwind#使うときに気をつけること',
  '/styles/motion#elevation': '/styles/light#elevation',
  '/styles/motion#prefers-reduced-motion': '/styles/motion#prefers-reduced-motion-と一時停止',
  // headings of Spacing and Size, now on Dimension (V2-01). A redirect keeps the hash, so the new path has the keys too.
  // #使い方 exists on Dimension and needs no key.
  '/styles/spacing#layout-spacing': '/styles/dimension#layout-space',
  '/styles/spacing#component-spacing': '/styles/dimension#component-space',
  '/styles/spacing#primitive-参照元': '/styles/dimension#primitive',
  '/styles/size#component-size': '/styles/dimension#size',
  '/styles/size#primitive-参照元': '/styles/dimension#primitive',
  '/styles/dimension#layout-spacing': '/styles/dimension#layout-space',
  '/styles/dimension#component-spacing': '/styles/dimension#component-space',
  '/styles/dimension#component-size': '/styles/dimension#size',
  '/styles/dimension#primitive-参照元': '/styles/dimension#primitive',
  // component page template (概要 / 使い方 / アクセシビリティ)
  '/components/button#accessibility': '/components/button#アクセシビリティ',
  '/components/alert#accessibility': '/components/alert#アクセシビリティ',
  '/components/banner#accessibility': '/components/banner#アクセシビリティ',
  '/components/toast#accessibility': '/components/toast#アクセシビリティ',
  '/components/accordion#accessibility': '/components/accordion#アクセシビリティ',
  '/components/card#accessibility': '/components/card#アクセシビリティ',
  '/components/carousel#accessibility': '/components/carousel#アクセシビリティ',
  '/components/checkbox#accessibility': '/components/checkbox#アクセシビリティ',
  '/components/switch#accessibility': '/components/switch#アクセシビリティ',
  '/components/textarea#accessibility': '/components/textarea#アクセシビリティ',
  '/components/tooltip#accessibility': '/components/tooltip#アクセシビリティ',
  '/components/dialog#accessibility': '/components/dialog#アクセシビリティ',
  '/components/sheet#accessibility': '/components/sheet#アクセシビリティ',
  '/components/footer#accessibility': '/components/footer#アクセシビリティ',
  '/components/header#accessibility': '/components/header#アクセシビリティ',
  '/components/hero#accessibility': '/components/hero#アクセシビリティ',
  '/components/link#accessibility': '/components/link#アクセシビリティ',
  '/components/media#accessibility': '/components/media#アクセシビリティ',
  '/components/radio-group#accessibility': '/components/radio-group#アクセシビリティ',
  '/components/reveal#accessibility': '/components/reveal#アクセシビリティ',
  '/components/utakata#accessibility': '/components/utakata#アクセシビリティ',
  '/components/kasumi#accessibility': '/components/kasumi#アクセシビリティ',
  '/components/motion-pause-toggle#accessibility': '/components/motion-pause-toggle#アクセシビリティ',
  '/components/section-heading#accessibility': '/components/section-heading#アクセシビリティ',
  '/components/section#accessibility': '/components/section#アクセシビリティ',
  '/components/anchor-nav#accessibility': '/components/anchor-nav#アクセシビリティ',
  '/components/select#accessibility': '/components/select#アクセシビリティ',
  '/components/calendar#accessibility': '/components/calendar#アクセシビリティ',
  '/components/tabs#accessibility': '/components/tabs#アクセシビリティ',
  '/components/text-field#accessibility': '/components/text-field#アクセシビリティ',
  '/components/toggle-button#accessibility': '/components/toggle-button#アクセシビリティ',
  '/dashboard/app-header#accessibility': '/dashboard/app-header#アクセシビリティ',
  '/dashboard/app-shell#accessibility': '/dashboard/app-shell#アクセシビリティ',
  '/dashboard/nav-rail#accessibility': '/dashboard/nav-rail#アクセシビリティ',
  '/dashboard/status-bar#accessibility': '/dashboard/status-bar#アクセシビリティ',
  '/dashboard/mode-toggle#accessibility': '/dashboard/mode-toggle#アクセシビリティ',
  '/dashboard/panel#accessibility': '/dashboard/panel#アクセシビリティ',
  '/dashboard/dashboard-grid#accessibility': '/dashboard/dashboard-grid#アクセシビリティ',
  '/dashboard/pager#accessibility': '/dashboard/pager#アクセシビリティ',
  '/dashboard/badge#accessibility': '/dashboard/badge#アクセシビリティ',
  '/dashboard/table#accessibility': '/dashboard/table#アクセシビリティ',
  '/dashboard/date-grid#accessibility': '/dashboard/date-grid#アクセシビリティ',
  '/dashboard/activity-grid#accessibility': '/dashboard/activity-grid#アクセシビリティ',
  '/dashboard/chart#accessibility': '/dashboard/chart#アクセシビリティ',
  '/dashboard/stat#accessibility': '/dashboard/stat#アクセシビリティ',
  '/dashboard/checklist#accessibility': '/dashboard/checklist#アクセシビリティ',
  '/ocean/depth-section#accessibility': '/ocean/depth-section#アクセシビリティ',
  '/ocean/depth-gauge#accessibility': '/ocean/depth-gauge#アクセシビリティ',
  '/effects/noctiluca#accessibility': '/effects/noctiluca#アクセシビリティ',
  '/effects/komorebi#accessibility': '/effects/komorebi#アクセシビリティ',
  '/effects/inazuma#accessibility': '/effects/inazuma#アクセシビリティ',
  '/effects/yuki#accessibility': '/effects/yuki#アクセシビリティ',
  '/effects/shigure#accessibility': '/effects/shigure#アクセシビリティ',
  '/effects/hotaru#accessibility': '/effects/hotaru#アクセシビリティ',
  '/effects/hanafubuki#accessibility': '/effects/hanafubuki#アクセシビリティ',
  '/effects/kagerou#accessibility': '/effects/kagerou#アクセシビリティ',
  '/effects/deep-water#accessibility': '/effects/deep-water#アクセシビリティ',
  '/effects/material#accessibility': '/effects/material#アクセシビリティ',
  // headings of 0.1.0 that were renamed or moved (scripts/anchors-0.1.0.json, checked by check:pages)
  '/effects/pointer-follow#無効-停止':
    '/effects/pointer-follow#アクセシビリティ',
  '/effects/particle-field#無効-停止':
    '/effects/particle-field#アクセシビリティ',
  '/effects/displacement-field#無効-停止':
    '/effects/displacement-field#アクセシビリティ',
  '/principles/overview#about': '/principles/about',
  '/principles/overview#原則':
    '/principles/overview#原則-1-自然の観察からはじめ-言葉にする',
  '/principles/accessibility#方針':
    '/principles/accessibility#適合目標',
};

/* ---------- inheritance (V1-05): which principles and which upper-layer pages a page builds on ---------- */

/** Principle number → its heading on the principles page. */
export const principleLinks: Record<number, string> = {
  1: '/principles/overview#原則-1-自然の観察からはじめ-言葉にする',
  2: '/principles/overview#原則-2-置き換えられた言葉は-誰が使っても同じ意味を持つ',
};

export interface PageMeta {
  /** Principles the page carries (1, 2). Empty only on the principles page itself. */
  principles: number[];
  /** Pages of the upper layers the page is built from. */
  from: string[];
  /** Component / Effect pages: other names people use for it, revision number, date of the last revision. */
  aliases?: string[];
  revision?: number;
  updated?: string;
}

/** Routes that are not .mdx pages (an .mdx page keeps the same keys in its frontmatter). */
export const routeMeta: Record<string, PageMeta> = {
  '/demos': { principles: [1, 2], from: ['/themes/overview'] },
  '/demos/kikyo': { principles: [1], from: ['/themes/base'] },
  '/demos/whale-song': { principles: [1], from: ['/themes/ocean', '/effects/noctiluca'] },
  '/demos/whale-song/research': { principles: [1], from: ['/themes/ocean', '/components/card'] },
  '/demos/whale-song/whales': { principles: [1], from: ['/themes/ocean', '/components/tabs', '/components/sheet'] },
  '/demos/whale-song/tours': { principles: [1], from: ['/themes/ocean', '/guides/forms', '/components/toast'] },
  '/demos/whale-song/about': { principles: [1], from: ['/themes/ocean', '/components/dialog'] },
  '/demos/kokeniwa': { principles: [1], from: ['/themes/moss', '/dashboard/overview'] },
  '/demos/hidamari': { principles: [1, 2], from: ['/principles/overview', '/themes/base'] },
  '/demos/asagiri': { principles: [1], from: ['/themes/mist', '/components/kasumi'] },
  '/playground': { principles: [1], from: ['/effects/overview', '/themes/overview'] },
  '/playground/bubble-net': { principles: [1], from: ['/playground', '/themes/ocean'] },
  '/playground/terminal': { principles: [1], from: ['/playground', '/styles/motion'] },
  '/playground/friction': { principles: [1], from: ['/playground', '/styles/motion'] },
};

const standaloneLabels: Record<string, string> = {
  '/demos': 'Demos',
  '/demos/kikyo': 'Kikyo',
  '/demos/whale-song': 'Whale Song',
  '/demos/whale-song/research': 'Whale Song 研究',
  '/demos/whale-song/whales': 'Whale Song 尾びれの図鑑',
  '/demos/whale-song/tours': 'Whale Song ウォッチング',
  '/demos/whale-song/about': 'Whale Song 財団について',
  '/demos/kokeniwa': 'Kokeniwa',
  '/demos/hidamari': 'Hidamari',
  '/demos/asagiri': 'Asagiri',
  '/playground': 'Playground',
  '/playground/bubble-net': 'Bubble Net',
  '/playground/terminal': 'Terminal',
  '/playground/friction': 'Friction',
};

/** Short name of a page for links: its title; an Overview page goes by its section (and group). */
export function pageLabel(path: string): string | undefined {
  for (const s of sections)
    for (const g of s.groups) {
      const p = g.pages.find((x) => x.path === path);
      if (p) return p.title === 'Overview' ? (g.label ? `${s.label}（${g.label}）` : s.label) : p.title;
    }
  return standaloneLabels[path];
}

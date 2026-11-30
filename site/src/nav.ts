import type { ComponentType } from 'react';
import type { MDXProps } from 'mdx/types';

type Loader = () => Promise<{ default: ComponentType<MDXProps> }>;

export interface Page {
  slug: string;
  title: string;
  load: Loader;
}

export interface Section {
  id: string;
  label: string;
  description: string;
  pages: Page[];
}

/**
 * Site map. Add a page = add an .mdx file + one line here.
 */
export const sections: Section[] = [
  {
    id: 'principles',
    label: 'Principles',
    description: 'デザイン原則',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/principles/overview.mdx') },
      { slug: 'accessibility', title: 'Accessibility', load: () => import('./pages/principles/accessibility.mdx') },
    ],
  },
  {
    id: 'styles',
    label: 'Styles',
    description: 'タイポグラフィ・余白・寸法・カラー・動きなど',
    pages: [
      { slug: 'typography', title: 'Typography', load: () => import('./pages/styles/typography.mdx') },
      { slug: 'spacing', title: 'Spacing', load: () => import('./pages/styles/spacing.mdx') },
      { slug: 'size', title: 'Size', load: () => import('./pages/styles/size.mdx') },
      { slug: 'breakpoints', title: 'Breakpoints', load: () => import('./pages/styles/breakpoints.mdx') },
      { slug: 'color', title: 'Color', load: () => import('./pages/styles/color.mdx') },
      { slug: 'shape', title: 'Shape', load: () => import('./pages/styles/shape.mdx') },
      { slug: 'motion', title: 'Motion', load: () => import('./pages/styles/motion.mdx') },
      { slug: 'grid', title: 'Grid', load: () => import('./pages/styles/grid.mdx') },
    ],
  },
  {
    id: 'themes',
    label: 'Themes',
    description: '自然の情景ごとの Theme',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/themes/overview.mdx') },
      { slug: 'base', title: 'Base', load: () => import('./pages/themes/base.mdx') },
      { slug: 'ocean', title: 'Ocean', load: () => import('./pages/themes/ocean.mdx') },
      { slug: 'moss', title: 'Moss', load: () => import('./pages/themes/moss.mdx') },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    description: 'ボタン・入力欄などの部品',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/components/overview.mdx') },
      { slug: 'button', title: 'Button', load: () => import('./pages/components/button.mdx') },
      { slug: 'toggle-button', title: 'Toggle Button', load: () => import('./pages/components/toggle-button.mdx') },
      { slug: 'link', title: 'Link', load: () => import('./pages/components/link.mdx') },
      { slug: 'text-field', title: 'Text Field', load: () => import('./pages/components/text-field.mdx') },
      { slug: 'checkbox', title: 'Checkbox', load: () => import('./pages/components/checkbox.mdx') },
      { slug: 'radio-group', title: 'Radio Group', load: () => import('./pages/components/radio-group.mdx') },
      { slug: 'select', title: 'Select', load: () => import('./pages/components/select.mdx') },
      { slug: 'accordion', title: 'Accordion', load: () => import('./pages/components/accordion.mdx') },
      { slug: 'tabs', title: 'Tabs', load: () => import('./pages/components/tabs.mdx') },
      { slug: 'dialog', title: 'Dialog', load: () => import('./pages/components/dialog.mdx') },
      { slug: 'header', title: 'Header', load: () => import('./pages/components/header.mdx') },
      { slug: 'footer', title: 'Footer', load: () => import('./pages/components/footer.mdx') },
      { slug: 'hero', title: 'Hero', load: () => import('./pages/components/hero.mdx') },
      { slug: 'section-heading', title: 'Section Heading', load: () => import('./pages/components/section-heading.mdx') },
      { slug: 'media', title: 'Media', load: () => import('./pages/components/media.mdx') },
      { slug: 'card', title: 'Card', load: () => import('./pages/components/card.mdx') },
      { slug: 'carousel', title: 'Carousel', load: () => import('./pages/components/carousel.mdx') },
      { slug: 'reveal', title: 'Reveal', load: () => import('./pages/components/reveal.mdx') },
    ],
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'ダッシュボード用の部品',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/dashboard/overview.mdx') },
      { slug: 'app-header', title: 'App Header', load: () => import('./pages/dashboard/app-header.mdx') },
      { slug: 'mode-toggle', title: 'Mode Toggle', load: () => import('./pages/dashboard/mode-toggle.mdx') },
      { slug: 'panel', title: 'Panel', load: () => import('./pages/dashboard/panel.mdx') },
      { slug: 'dashboard-grid', title: 'Dashboard Grid', load: () => import('./pages/dashboard/dashboard-grid.mdx') },
      { slug: 'pager', title: 'Pager', load: () => import('./pages/dashboard/pager.mdx') },
      { slug: 'badge', title: 'Badge / Tag', load: () => import('./pages/dashboard/badge.mdx') },
      { slug: 'table', title: 'Table', load: () => import('./pages/dashboard/table.mdx') },
      { slug: 'date-grid', title: 'Date Grid', load: () => import('./pages/dashboard/date-grid.mdx') },
      { slug: 'activity-grid', title: 'Activity Grid', load: () => import('./pages/dashboard/activity-grid.mdx') },
      { slug: 'chart', title: 'Bar Chart / Sparkline', load: () => import('./pages/dashboard/chart.mdx') },
      { slug: 'stat', title: 'Stat', load: () => import('./pages/dashboard/stat.mdx') },
      { slug: 'empty-state', title: 'Empty State', load: () => import('./pages/dashboard/empty-state.mdx') },
      { slug: 'meta-line', title: 'Meta Line', load: () => import('./pages/dashboard/meta-line.mdx') },
      { slug: 'checklist', title: 'Checklist', load: () => import('./pages/dashboard/checklist.mdx') },
      { slug: 'prose', title: 'Prose', load: () => import('./pages/dashboard/prose.mdx') },
    ],
  },
  {
    id: 'effects',
    label: 'Effects',
    description: '自然の動きを足す装飾',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/effects/overview.mdx') },
      { slug: 'pointer-follow', title: 'pointerFollow', load: () => import('./pages/effects/pointer-follow.mdx') },
      { slug: 'particle-field', title: 'particleField', load: () => import('./pages/effects/particle-field.mdx') },
      { slug: 'pointer-ripple', title: 'pointerRipple', load: () => import('./pages/effects/pointer-ripple.mdx') },
      { slug: 'ambient-timer', title: 'ambientTimer', load: () => import('./pages/effects/ambient-timer.mdx') },
      { slug: 'displacement-field', title: 'displacementField', load: () => import('./pages/effects/displacement-field.mdx') },
      { slug: 'noctiluca', title: 'Noctiluca', load: () => import('./pages/effects/noctiluca.mdx') },
      { slug: 'komorebi', title: 'Komorebi', load: () => import('./pages/effects/komorebi.mdx') },
      { slug: 'inazuma', title: 'Inazuma', load: () => import('./pages/effects/inazuma.mdx') },
      { slug: 'yuki', title: 'Yuki', load: () => import('./pages/effects/yuki.mdx') },
      { slug: 'shigure', title: 'Shigure', load: () => import('./pages/effects/shigure.mdx') },
      { slug: 'hotaru', title: 'Hotaru', load: () => import('./pages/effects/hotaru.mdx') },
      { slug: 'hanafubuki', title: 'Hanafubuki', load: () => import('./pages/effects/hanafubuki.mdx') },
      { slug: 'kagerou', title: 'Kagerou', load: () => import('./pages/effects/kagerou.mdx') },
    ],
  },
  {
    id: 'guides',
    label: 'Guides',
    description: '導入・他のツールとの連携',
    pages: [{ slug: 'tailwind', title: 'Tailwind で使う', load: () => import('./pages/guides/tailwind.mdx') }],
  },
  {
    id: 'assets',
    label: 'Assets',
    description: 'アイコン・ロゴ',
    pages: [
      { slug: 'icons', title: 'Icons', load: () => import('./pages/assets/icons.mdx') },
      { slug: 'logo', title: 'Logo', load: () => import('./pages/assets/logo.mdx') },
    ],
  },
];

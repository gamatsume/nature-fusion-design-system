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
    description: 'デザインの考え方と、判断の拠り所になる原則。',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/principles/overview.mdx') },
      { slug: 'accessibility', title: 'Accessibility', load: () => import('./pages/principles/accessibility.mdx') },
    ],
  },
  {
    id: 'styles',
    label: 'Styles',
    description: 'タイポグラフィ、余白、カラーなど、見た目の基礎となるトークン。',
    pages: [
      { slug: 'typography', title: 'Typography', load: () => import('./pages/styles/typography.mdx') },
      { slug: 'spacing', title: 'Spacing', load: () => import('./pages/styles/spacing.mdx') },
      { slug: 'breakpoints', title: 'Breakpoints', load: () => import('./pages/styles/breakpoints.mdx') },
      { slug: 'color', title: 'Color', load: () => import('./pages/styles/color.mdx') },
      { slug: 'grid', title: 'Grid', load: () => import('./pages/styles/grid.mdx') },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    description: 'Base UI をベースにした、アクセシブルな React コンポーネント。',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/components/overview.mdx') },
      { slug: 'button', title: 'Button', load: () => import('./pages/components/button.mdx') },
    ],
  },
  {
    id: 'assets',
    label: 'Assets',
    description: 'アイコン、ロゴなど、デザインに使う素材。',
    pages: [
      { slug: 'icons', title: 'Icons', load: () => import('./pages/assets/icons.mdx') },
      { slug: 'logo', title: 'Logo', load: () => import('./pages/assets/logo.mdx') },
    ],
  },
];

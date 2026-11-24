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
    description: 'タイポグラフィ・余白・カラー',
    pages: [
      { slug: 'typography', title: 'Typography', load: () => import('./pages/styles/typography.mdx') },
      { slug: 'spacing', title: 'Spacing', load: () => import('./pages/styles/spacing.mdx') },
      { slug: 'breakpoints', title: 'Breakpoints', load: () => import('./pages/styles/breakpoints.mdx') },
      { slug: 'color', title: 'Color', load: () => import('./pages/styles/color.mdx') },
      { slug: 'shape', title: 'Shape', load: () => import('./pages/styles/shape.mdx') },
      { slug: 'grid', title: 'Grid', load: () => import('./pages/styles/grid.mdx') },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    description: 'React + Base UI',
    pages: [
      { slug: 'overview', title: 'Overview', load: () => import('./pages/components/overview.mdx') },
      { slug: 'button', title: 'Button', load: () => import('./pages/components/button.mdx') },
      { slug: 'link', title: 'Link', load: () => import('./pages/components/link.mdx') },
      { slug: 'text-field', title: 'Text Field', load: () => import('./pages/components/text-field.mdx') },
      { slug: 'checkbox', title: 'Checkbox', load: () => import('./pages/components/checkbox.mdx') },
      { slug: 'radio-group', title: 'Radio Group', load: () => import('./pages/components/radio-group.mdx') },
      { slug: 'select', title: 'Select', load: () => import('./pages/components/select.mdx') },
      { slug: 'accordion', title: 'Accordion', load: () => import('./pages/components/accordion.mdx') },
      { slug: 'tabs', title: 'Tabs', load: () => import('./pages/components/tabs.mdx') },
      { slug: 'dialog', title: 'Dialog', load: () => import('./pages/components/dialog.mdx') },
    ],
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

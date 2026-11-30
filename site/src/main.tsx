import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import '@nf/tokens/tokens.css';
import './site.css';
import { sections } from './nav';
import { Layout } from './Layout';
import { Home } from './Home';
import { mdxComponents } from './docs';
import { DemosIndex } from './demos/DemosIndex';
import { DemoLoading, type DemoLayout } from './demos/DemoLoading';
import type { ThemeName } from '@nf/tokens';

const Kikyo = lazy(() => import('./demos/Kikyo'));
const Playground = lazy(() => import('./playground/Playground'));
const WhaleSong = lazy(() => import('./demos/WhaleSong'));
const Kokeniwa = lazy(() => import('./demos/Kokeniwa'));
const demoPage = (Page: typeof Kikyo, theme: ThemeName, layout: DemoLayout) => (
  <Suspense fallback={<DemoLoading theme={theme} layout={layout} />}>
    <Page />
  </Suspense>
);

/** Docs page / playground loading: a quiet skeleton in the content column. */
const PageLoading = () => (
  <div className="site-loading" role="status" aria-busy="true">
    <span className="site-loading__label">読み込み中</span>
    <div className="site-loading__title" aria-hidden="true" />
    <div className="site-loading__line" aria-hidden="true" />
    <div className="site-loading__line" data-short aria-hidden="true" />
  </div>
);

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        ...sections.flatMap((section) => [
          { path: section.id, element: <Navigate to={section.pages[0].slug} replace /> },
          ...section.pages.map((page) => {
            const Content = lazy(page.load);
            return {
              path: `${section.id}/${page.slug}`,
              element: (
                <Suspense fallback={<PageLoading />}>
                  <Content components={mdxComponents} />
                </Suspense>
              ),
            };
          }),
        ]),
        { path: 'demos', element: <DemosIndex /> },
        {
          path: 'playground',
          element: (
            <Suspense fallback={<PageLoading />}>
              <Playground />
            </Suspense>
          ),
        },
        { path: '*', element: <p>ページが見つかりません。</p> },
      ],
    },
    // Demos: full screen, outside the docs layout
    { path: 'demos/kikyo', element: demoPage(Kikyo, 'base', 'kikyo') },
    { path: 'demos/whale-song', element: demoPage(WhaleSong, 'ocean', 'whale-song') },
    { path: 'demos/kokeniwa', element: demoPage(Kokeniwa, 'moss', 'kokeniwa') },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

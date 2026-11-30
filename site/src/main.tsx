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

const Kikyo = lazy(() => import('./demos/Kikyo'));
const Playground = lazy(() => import('./playground/Playground'));
const WhaleSong = lazy(() => import('./demos/WhaleSong'));
const Kokeniwa = lazy(() => import('./demos/Kokeniwa'));
const demoPage = (Page: typeof Kikyo) => (
  <Suspense fallback={null}>
    <Page />
  </Suspense>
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
                <Suspense fallback={<p className="site-loading">Loading…</p>}>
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
            <Suspense fallback={<p className="site-loading">Loading…</p>}>
              <Playground />
            </Suspense>
          ),
        },
        { path: '*', element: <p>ページが見つかりません。</p> },
      ],
    },
    // Demos: full screen, outside the docs layout
    { path: 'demos/kikyo', element: demoPage(Kikyo) },
    { path: 'demos/whale-song', element: demoPage(WhaleSong) },
    { path: 'demos/kokeniwa', element: demoPage(Kokeniwa) },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider, useLocation } from 'react-router';
import '@nf/tokens/tokens.css';
import './site.css';
import { pages, redirects } from './nav';
import { Layout } from './Layout';
import { Home } from './Home';
import { mdxComponents, PageMetaContext } from './docs';
import { DemosIndex } from './demos/DemosIndex';
import { DemoLoading, type DemoLayout } from './demos/DemoLoading';
import type { ThemeName } from '@nf/tokens';
import type { MDXProps } from 'mdx/types';

const Kikyo = lazy(() => import('./demos/Kikyo'));
const Playground = lazy(() => import('./playground/Playground'));
const BubbleNet = lazy(() => import('./playground/works/bubble-net/BubbleNet'));
const Terminal = lazy(() => import('./playground/works/terminal/Terminal'));
const Friction = lazy(() => import('./playground/works/friction/Friction'));
const WhaleSong = lazy(() => import('./demos/WhaleSong'));
const Kokeniwa = lazy(() => import('./demos/Kokeniwa'));
const Hidamari = lazy(() => import('./demos/Hidamari'));
const demoPage = (Page: typeof Kikyo, theme: ThemeName, layout: DemoLayout) => (
  <Suspense fallback={<DemoLoading theme={theme} layout={layout} />}>
    <Page />
  </Suspense>
);

/** Path redirect that keeps the query and the #heading. */
function Redirect({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: to, search, hash }} replace />;
}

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
        ...pages.map((page) => {
          // the page's frontmatter (principles / from) reaches its PageHeader
          const Content = lazy(async () => {
            const { default: Page, frontmatter } = await page.load();
            return {
              default: (props: MDXProps) => (
                <PageMetaContext.Provider value={frontmatter}>
                  <Page {...props} />
                </PageMetaContext.Provider>
              ),
            };
          });
          return {
            path: page.path.slice(1),
            element: (
              <Suspense fallback={<PageLoading />}>
                <Content components={mdxComponents} />
              </Suspense>
            ),
          };
        }),
        // section indexes and old URLs (nav.ts)
        ...Object.entries(redirects).map(([from, to]) => ({ path: from.slice(1), element: <Redirect to={to} /> })),
        { path: 'demos', element: <DemosIndex /> },
        {
          path: 'playground',
          element: (
            <Suspense fallback={<PageLoading />}>
              <Playground />
            </Suspense>
          ),
        },
        {
          path: 'playground/bubble-net',
          element: (
            <Suspense fallback={<PageLoading />}>
              <BubbleNet />
            </Suspense>
          ),
        },
        {
          path: 'playground/terminal',
          element: (
            <Suspense fallback={<PageLoading />}>
              <Terminal />
            </Suspense>
          ),
        },
        {
          path: 'playground/friction',
          element: (
            <Suspense fallback={<PageLoading />}>
              <Friction />
            </Suspense>
          ),
        },
        { path: '*', element: <p>ページが見つかりません。</p> },
      ],
    },
    // Demos: full screen, outside the docs layout
    { path: 'demos/kikyo', element: demoPage(Kikyo, 'base', 'kikyo') },
    { path: 'demos/whale-song', element: demoPage(WhaleSong, 'ocean', 'whale-song') },
    { path: 'demos/whale-song/research', element: demoPage(WhaleSong, 'ocean', 'whale-song') },
    { path: 'demos/whale-song/whales', element: demoPage(WhaleSong, 'ocean', 'whale-song') },
    { path: 'demos/whale-song/tours', element: demoPage(WhaleSong, 'ocean', 'whale-song') },
    { path: 'demos/whale-song/about', element: demoPage(WhaleSong, 'ocean', 'whale-song') },
    { path: 'demos/kokeniwa', element: demoPage(Kokeniwa, 'moss', 'kokeniwa') },
    { path: 'demos/hidamari', element: demoPage(Hidamari, 'base', 'hidamari') },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

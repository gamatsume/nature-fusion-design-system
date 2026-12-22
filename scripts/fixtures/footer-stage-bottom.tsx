// For scripts/check-footer-stage.mjs only (not a site page): an Ocean page that ends in Footer layout="stage", as on a
// product page. From 768px the scene's height reads the band's measured values (Footer.ocean.css clamp, middle term),
// the case the docs samples (/components/footer) do not reach. window.__unmount() removes the Footer.
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import '../../src/tokens/tokens.css';
import { FooterOceanStage } from '../../src/components/Footer/Footer.ocean.stage';

const links = (prefix: string) => [1, 2, 3, 4].map((n) => ({ label: `${prefix}の項目 ${n}`, href: `/${prefix}/${n}` }));

function Page() {
  const [shown, setShown] = useState(true);
  (window as unknown as { __unmount: () => void }).__unmount = () => flushSync(() => setShown(false));
  return (
    <>
      <main style={{ minHeight: '120vh', padding: '2rem' }}>
        <h1>検査用のページ</h1>
        <p>このページの最後にフッターの stage がある。</p>
      </main>
      {shown && (
        <FooterOceanStage
          logo={<span>Fixture</span>}
          description="検査用の説明文。帯の高さをつくる。"
          groups={[
            { title: '作品', links: links('works') },
            { title: '記録', links: links('notes') },
            { title: '案内', links: links('about') },
          ]}
          copyright="© Fixture"
          scene={<p style={{ fontSize: '4rem' }}>深い海</p>}
        />
      )}
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);

// For scripts/check-header-anchor.mjs only (not a site page): a Header whose menu links lead to places in the page
// (Codex N-005). ?variant=standard|ocean|mist&menu=responsive|always|both. Each place has its own link after its heading.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/tokens/tokens.css';
import { Header, type HeaderMenu, type HeaderVariant } from '../../src/components/Header';
import { Navigation } from '../../src/components/Navigation';
import { Switch } from '../../src/components/Switch';

const q = new URLSearchParams(location.search);
const items = [
  { label: '見出し', href: '#heading' },
  { label: '区画', href: '#section', items: [{ label: '名前のある区画', href: '#named' }] },
  { label: '箱', href: '#box' },
  { label: '欄', href: '#field' },
  { label: 'ない場所', href: '#nowhere' },
  { label: '日本語', href: '#%E6%BD%AE' },
];
const tall = { minHeight: '120vh' };

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header
      variant={q.get('variant') as HeaderVariant}
      menu={q.get('menu') as HeaderMenu}
      logo={<a href="#root">Logo</a>}
      navigation={<Navigation items={items} />}
      drawerActions={<><Switch label="動き" /><a href="#section" className="in-actions">予約</a></>}
    />
    <main>
      <h1>検査用</h1>
      <a href="/first">first</a>
      <div style={tall}><h2 id="heading">見出し</h2><a href="/x" className="after-heading">x</a></div>
      <section id="section" style={tall}><p>lead</p><h2>区画</h2><a href="/x" className="after-section">x</a></section>
      <section id="named" aria-labelledby="name" style={tall}><h2>別の見出し</h2><h3 id="name">名前のある区画</h3><a href="/x" className="after-named">x</a></section>
      <div id="box" style={tall}><p>箱</p><a href="/x" className="after-box">x</a></div>
      <div style={tall}><input id="field" aria-label="欄" /><a href="/x" className="after-field">x</a></div>
      <div style={tall}><h2 id="潮">潮</h2><a href="/x" className="after-潮">x</a></div>
    </main>
  </StrictMode>,
);

import { Link } from 'react-router';
import { sections } from './nav';

export function Home() {
  return (
    <div className="home">
      <section className="home-hero">
        <p className="home-hero__eyebrow">Design System</p>
        <h1>Nature Fusion</h1>
        <p className="home-hero__lead">ウェブサイトのためのデザインシステム</p>
      </section>
      <ul className="home-cards">
        {sections.map((s) => (
          <li key={s.id}>
            <Link to={`/${s.id}`} className="home-card">
              <h2>{s.label}</h2>
              <p>{s.description}</p>
            </Link>
          </li>
        ))}
        <li>
          <Link to="/demos" className="home-card">
            <h2>Demos</h2>
            <p>Theme ごとのウェブサイトのサンプル</p>
          </Link>
        </li>
        <li>
          <Link to="/playground" className="home-card">
            <h2>Playground</h2>
            <p>Effect を調整して試す（Beta）</p>
          </Link>
        </li>
      </ul>
    </div>
  );
}

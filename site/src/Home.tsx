import { Link } from 'react-router';
import { sections } from './nav';

export function Home() {
  return (
    <div className="home">
      <section className="home-hero">
        <p className="home-hero__eyebrow">Design System</p>
        <h1>Nature Fusion</h1>
        <p className="home-hero__lead">
          ウェブサイトをつくるための、デザインとコードの共通言語。
        </p>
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
      </ul>
    </div>
  );
}

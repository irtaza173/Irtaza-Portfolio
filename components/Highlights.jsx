'use client';
import { highlights } from '@/data/resume';

/** Four results side by side: the figure, what it means, and the tools behind it. */
export default function Highlights() {
  return (
    <section id="impact" className="impact" aria-labelledby="impact-title">
      <div className="wide">
        <header className="impact-head">
          <h2 className="display-lg" id="impact-title">Selected impact</h2>
          <p>Recent results from client and employer work, in the numbers that mattered to each team.</p>
        </header>
        <div className="impact-grid">
          {highlights.map((h) => (
            <article key={h.title} className="impact-card">
              <p className={`impact-figure ${h.figure.length > 7 ? 'is-long' : ''}`}>{h.figure}</p>
              <p className="story-unit">{h.unit}</p>
              <h3>{h.title}</h3>
              <p className="story-copy">{h.text}</p>
              <ul className="story-tags">
                {h.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

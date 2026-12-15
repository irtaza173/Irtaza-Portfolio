'use client';
import { highlights } from '@/data/resume';

// The device screen that shows each result, in the order of `highlights`.
const scenes = ['repos', 'build', 'release', 'portal'];

export default function Highlights() {
  return (
    <div id="impact" className="impact">
      {highlights.map((h, i) => (
        <section key={h.title} className={`story story-${scenes[i]}`} data-scene={scenes[i]} aria-labelledby={`impact-${i}`}>
          <div className="wrap story-grid">
            <div className="slot">{scenes[i] === 'portal' && <p className="slot-hint">Illustrated screen, not patient data</p>}</div>
            <div className="story-text">
              {i === 0 && (
                <div className="story-intro">
                  <h2>Selected impact</h2>
                  <p>Recent results from client and employer work, in the numbers that mattered to each team.</p>
                </div>
              )}
              <p className={`story-figure ${h.figure.length > 7 ? 'is-long' : ''}`}>
                {h.figure}
                <span>{h.unit}</span>
              </p>
              <h3 id={`impact-${i}`} className="display-md">{h.title}</h3>
              <p className="story-copy">{h.text}</p>
              <ul className="story-tags">
                {h.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

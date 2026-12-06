'use client';
import { projects } from '@/data/resume';
import { SectionHeading } from './motion';

export default function Systems() {
  return (
    <section id="work" className="section section-tint">
      <div className="wrap">
        <SectionHeading title="Production systems" sub="Software I built for employers and clients, in use by real patients, shoppers and teams." />
        <div className="rows">
          {projects.web.map((p) => (
            <article key={p.name} className="row">
              <div>
                <h3 className="display-md">{p.name}</h3>
                <p className="muted mt-1" style={{ fontSize: '0.9rem' }}>{p.company}</p>
              </div>
              <p>{p.description}</p>
              <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

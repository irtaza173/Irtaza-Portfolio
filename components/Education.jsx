'use client';
import { education, certifications, languages } from '@/data/resume';

export default function Education() {
  return (
    <section className="section section-tint" aria-label="Education and certifications">
      <div className="wrap edu-grid">
        <div>
          <h3>Education</h3>
          <div className="edu-item">
            <strong>{education.degree}</strong>
            <span>{education.institution}, {education.location}. {education.period}</span>
          </div>
        </div>
        <div>
          <h3>Certifications</h3>
          {certifications.map((c) => (
            <div key={c.title} className="edu-item">
              <strong>{c.title}</strong>
              <span>{c.issuer}</span>
            </div>
          ))}
        </div>
        <div>
          <h3>Languages</h3>
          {languages.map((l) => (
            <div key={l} className="edu-item"><strong>{l}</strong></div>
          ))}
        </div>
      </div>
    </section>
  );
}

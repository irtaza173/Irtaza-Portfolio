'use client';
import { aboutSections, education, certifications } from '@/data/resume';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about-grid">
        <div>
          <h2 className="display-lg mb-8">About</h2>
          <p className="about-quote">
            I care about software that keeps working after launch: clear architecture, honest estimates and code the next
            developer can read.
          </p>
          <figure className="portrait">
            <img src="/profile-enhanced.webp" alt="Portrait of Irtaza Nadeem" width="760" height="950" loading="lazy" />
          </figure>
        </div>
        <div className="about-body">
          {aboutSections.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <dl className="about-meta">
            <div><dt>Based in</dt><dd>Islamabad, Pakistan</dd></div>
            <div><dt>Languages</dt><dd>English, Urdu</dd></div>
            <div><dt>Cloud</dt><dd>AWS, Azure</dd></div>
            <div><dt>Education</dt><dd>{education.degree}, {education.institution} ({education.period})</dd></div>
            <div><dt>Certifications</dt><dd>{certifications.length} {certifications[0].issuer} courses: .NET Core with React and Angular</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

import { personalInfo, experience, skills, education, certifications, languages, yearsExperience } from '@/data/resume';
import ResumeActions from './ResumeActions';
import './resume.css';

const SITE = 'https://irtaza-portfolio.vercel.app';

export const metadata = {
  title: 'Resume | Irtaza Nadeem, Senior Full-Stack Developer',
  description: `Resume of Irtaza Nadeem: ${yearsExperience} years building .NET, Angular and React software on AWS and Azure.`,
  alternates: { canonical: '/resume' },
};

const display = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function ResumePage() {
  const contacts = [
    { label: 'Email', href: `mailto:${personalInfo.email}`, text: personalInfo.email },
    { label: 'Phone', href: `tel:${personalInfo.phone.replace(/\s/g, '')}`, text: personalInfo.phone },
    { label: 'LinkedIn', href: personalInfo.linkedin, text: display(personalInfo.linkedin) },
    { label: 'GitHub', href: personalInfo.github, text: display(personalInfo.github) },
    { label: 'Portfolio', href: SITE, text: display(SITE) },
  ];

  return (
    <div className="resume-shell">
      <ResumeActions />
      <article className="resume" aria-label="Resume of Irtaza Nadeem">
        <header className="r-head">
          <div>
            <h1>{personalInfo.name}</h1>
            <p className="r-title">Senior Full-Stack Developer · .NET / C# · TypeScript · Angular · React · AWS &amp; Azure</p>
            <p className="r-loc">{personalInfo.location} · Open to remote roles</p>
          </div>
          <ul className="r-contacts">
            {contacts.map((c) => (
              <li key={c.label}>
                <span>{c.label}</span>
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{c.text}</a>
              </li>
            ))}
          </ul>
        </header>

        <section>
          <h2>Professional summary</h2>
          <p>
            Senior Full-Stack Developer with {yearsExperience} years of experience building, integrating and running web
            applications end to end for clients in the USA, Europe and Pakistan: front end, APIs, databases, cloud and DevOps. Strong in C# / .NET Core,
            TypeScript / Node.js, Angular and React, with hands-on cloud delivery on AWS and Azure: containerized services
            on ECS, event-driven scheduling, and CI/CD pipelines with approval gates and automatic rollback. Known for
            taking dev builds safely to production, modernizing large legacy codebases, and building secure tooling that
            other teams can reuse.
          </p>
        </section>

        <section>
          <h2>Core skills</h2>
          <dl className="r-skills">
            {Object.values(skills).map((g) => (
              <div key={g.title}>
                <dt>{g.title}</dt>
                <dd>{g.technologies.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Professional experience</h2>
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="r-job">
              <div className="r-job-head">
                <h3>
                  {job.title} <span>| {job.company}</span>
                </h3>
                <p>{job.period} · {job.location}</p>
              </div>
              <ul>
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Selected projects</h2>
          <p className="r-note">
            Open-source work with live demos and code at{' '}
            <a href={`${SITE}/#projects`} target="_blank" rel="noopener noreferrer">{display(SITE)}/#projects</a> and{' '}
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">{display(personalInfo.github)}</a>.
          </p>
        </section>

        <section className="r-cols">
          <div>
            <h2>Education</h2>
            <p><strong>{education.degree}</strong>, {education.institution}, {education.location} ({education.period})</p>
          </div>
          <div>
            <h2>Certifications</h2>
            {certifications.map((c) => (
              <p key={c.title}>{c.title} ({c.issuer})</p>
            ))}
          </div>
          <div>
            <h2>Languages</h2>
            <p>{languages.join(', ')}</p>
          </div>
        </section>
      </article>
    </div>
  );
}

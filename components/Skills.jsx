'use client';
import { skills } from '@/data/resume';
import { SectionHeading } from './motion';

const blurbs = {
  frontend: 'Responsive single-page apps that stay fast as they grow, with tested components and accessible markup.',
  backend: 'Clean, versioned APIs and services in C# and Node, from a single REST API to event-driven microservices.',
  'database & cloud': 'Relational and document data modelled for the queries that matter, shipped to AWS or Azure with CI/CD.',
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading title="What I work with" sub="The three layers I take responsibility for on a project, and the tools I use for each." />
        <div className="cap-list">
          {Object.values(skills).map((skill) => (
            <div key={skill.title} className="cap">
              <h3 className="display-md capitalize">{skill.title}</h3>
              <p>{blurbs[skill.title] ?? skill.description}</p>
              <div className="cap-tags">
                {skill.technologies.map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

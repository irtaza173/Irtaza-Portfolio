'use client';
import { FiServer, FiLayout, FiCloud, FiDatabase, FiShield, FiTool } from 'react-icons/fi';
import { skills } from '@/data/resume';
import { SectionHeading } from './motion';
import { techIcons } from './techIcons';

const icons = { backend: FiServer, frontend: FiLayout, cloud: FiCloud, data: FiDatabase, security: FiShield, tools: FiTool };

const iconFor = (tech) => {
  const key = Object.keys(techIcons).find((k) => k.toLowerCase() === tech.toLowerCase() || tech.toLowerCase().startsWith(k.toLowerCase().replace('.js', '')));
  return key ? techIcons[key] : null;
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading title="Skills" sub="What I use day to day, grouped by the part of the system it belongs to." />
        <div className="skill-grid">
          {Object.entries(skills).map(([key, group]) => {
            const Icon = icons[key] ?? FiTool;
            return (
              <div key={key} className="skill-card">
                <div className="skill-card-head">
                  <span className="skill-card-icon"><Icon size={20} aria-hidden="true" /></span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <ul className="skill-list">
                  {group.technologies.map((tech) => {
                    const found = iconFor(tech);
                    const TIcon = found?.[0];
                    return (
                      <li key={tech}>
                        {TIcon ? <TIcon style={{ color: found[1] }} aria-hidden="true" /> : <span className="skill-bullet" aria-hidden="true" />}
                        {tech}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

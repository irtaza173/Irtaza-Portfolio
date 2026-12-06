'use client';
import { techStack } from '@/data/resume';
import { techIcons } from './techIcons';

function Chip({ tech }) {
  const [Icon, color] = techIcons[tech] ?? [];
  return (
    <span className="tech-chip">
      {Icon && <Icon className="tech-chip-icon" style={{ color }} aria-hidden="true" />}
      {tech}
    </span>
  );
}

/** Two slow rows of the tools I use; hovering pauses them. */
export default function TechStack() {
  const half = Math.ceil(techStack.length / 2);
  const rows = [techStack.slice(0, half), techStack.slice(half)];
  return (
    <section className="tech-band" aria-label="Tech stack">
      <p className="sr-only">Tools I use: {techStack.join(', ')}.</p>
      <div className="relative space-y-3 tech-rows" aria-hidden="true">
        <div className="absolute left-0 top-0 bottom-0 w-24 marquee-fade-left z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 marquee-fade-right z-10 pointer-events-none" />
        {rows.map((row, r) => (
          <div key={r} className={`marquee-track ${r === 1 ? 'marquee-reverse' : ''}`}>
            {[...row, ...row, ...row, ...row].map((tech, i) => (
              <Chip key={`${tech}-${i}`} tech={tech} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

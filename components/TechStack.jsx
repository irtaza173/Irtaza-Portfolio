'use client';
import { motion } from 'framer-motion';
import { techStack } from '@/data/resume';
import { techIcons } from './techIcons';

function Chip({ tech }) {
  const [Icon, color] = techIcons[tech] ?? [];
  return (
    <span className="tech-chip">
      {Icon && <Icon className="tech-chip-icon" style={{ color }} />}
      {tech}
    </span>
  );
}

/** Two marquee rows scrolling in opposite directions; hovering pauses them. */
export default function TechStack() {
  const half = Math.ceil(techStack.length / 2);
  const rows = [techStack.slice(0, half), techStack.slice(half)];
  return (
    <section className="tech-section py-16 overflow-hidden">
      <motion.p
        className="text-center section-label mb-8"
        initial={{ opacity: 0, letterSpacing: '0.6em' }}
        whileInView={{ opacity: 1, letterSpacing: '0.25em' }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        Tech Stack
      </motion.p>
      <div className="relative space-y-4 tech-rows">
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

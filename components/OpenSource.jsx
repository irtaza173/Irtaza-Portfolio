'use client';
import { SectionHeading } from './motion';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiStar } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';
import { useProjects } from '@/context/ProjectsContext';

export default function OpenSource() {
  const { projects, source } = useProjects();
  const [filter, setFilter] = useState('All');
  const filters = useMemo(() => ['All', ...new Set(projects.map((p) => p.stack))], [projects]);
  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.stack === filter)),
    [filter, projects],
  );
  const liveCount = projects.filter((p) => p.live).length;

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <SectionHeading label="Things I've built" title="Projects" className="mb-3" />
            <p style={{ color: 'var(--text-muted)' }}>
              {projects.length} open-source projects, {liveCount} with live demos. Every one has its code on GitHub.
              {source === 'github' && <span className="live-sync"> · synced live from GitHub</span>}
            </p>
          </div>
          <div className="filter-bar" role="tablist" aria-label="Filter projects by stack">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`filter-chip relative ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {filter === f && (
                  <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {list.map((p, index) => (
              <motion.article
                key={p.name}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ delay: Math.min(index, 4) * 0.05, duration: 0.35 }}
                className="h-full"
                style={{ perspective: 1000 }}
              >
                <div className="card tilt overflow-hidden group flex flex-col h-full">
                <motion.a
                  href={p.live ?? p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={p.live ? 'Live ↗' : 'Code ↗'}
                  initial={{ clipPath: 'inset(0 0 100% 0)' }}
                  whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                  className="project-shot"
                  aria-label={`${p.live ? 'Open live demo of' : 'View source of'} ${p.name}`}
                >
                  {p.image ? (
                    <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" width="800" height="500" />
                  ) : (
                    <span className="shot-placeholder">{p.name}</span>
                  )}
                  {p.isNew && <span className="new-badge">New</span>}
                  <span className="shot-overlay">{p.live ? 'Open live demo ↗' : 'View code ↗'}</span>
                </motion.a>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text)' }}>
                      {p.name}
                    </h3>
                    <span className="text-xs font-semibold whitespace-nowrap flex items-center gap-2" style={{ color: 'var(--accent)' }}>
                      {p.subtitle}
                      {p.stars > 0 && (
                        <span className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }} title={`${p.stars} GitHub stars`}>
                          <FiStar size={12} /> {p.stars}
                        </span>
                      )}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed mb-4 mt-2" style={{ color: 'var(--text-secondary)' }}>
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map((t) => (
                      <span key={t} className="tag-neutral tag">{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-auto">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm">
                        <FiExternalLink size={14} /> Live demo
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">
                      <FiGithub size={14} /> Code
                    </a>
                  </div>
                </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="text-center mt-10 text-sm" style={{ color: 'var(--text-muted)' }}>
          More on{' '}
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
            github.com/irtaza173
          </a>
        </p>
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { openSource, personalInfo } from '../data/resume';

const FILTERS = ['All', 'React', 'Angular', 'Next.js', '.NET'];

export default function OpenSource() {
  const [filter, setFilter] = useState('All');
  const list = useMemo(
    () => (filter === 'All' ? openSource : openSource.filter((p) => p.stack === filter)),
    [filter],
  );
  const liveCount = openSource.filter((p) => p.live).length;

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
            <p className="section-label mb-3">Things I've built</p>
            <h2 className="heading-lg mb-3">Projects</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              {openSource.length} open-source projects, {liveCount} with live demos. Every one has its code on GitHub.
            </p>
          </div>
          <div className="filter-bar" role="tablist" aria-label="Filter projects by stack">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`filter-chip ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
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
                className="card overflow-hidden group flex flex-col"
              >
                <a
                  href={p.live ?? p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-shot"
                  aria-label={`${p.live ? 'Open live demo of' : 'View source of'} ${p.name}`}
                >
                  <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" width="800" height="500" />
                  {p.isNew && <span className="new-badge">New</span>}
                  <span className="shot-overlay">{p.live ? 'Open live demo ↗' : 'View code ↗'}</span>
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text)' }}>
                      {p.name}
                    </h3>
                    <span className="text-xs font-semibold whitespace-nowrap" style={{ color: 'var(--accent)' }}>
                      {p.subtitle}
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

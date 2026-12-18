'use client';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { FiExternalLink, FiGithub, FiStar } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';
import { useProjects } from '@/context/ProjectsContext';
import { SectionHeading } from './motion';

// The screenshot tips towards the pointer.
const tilt = (e) => {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
};
const untilt = (e) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

export default function OpenSource() {
  const { projects, source } = useProjects();
  const [filter, setFilter] = useState('All');
  const [all, setAll] = useState(false);
  const filters = useMemo(() => ['All', ...new Set(projects.map((p) => p.stack))], [projects]);
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.stack === filter)), [filter, projects]);
  // The first project leads; the last one fills its row when it would sit alone.
  const lead = filter === 'All' ? 1 : 0;
  // Show four at first, so the section stays short; the rest are one tap away.
  const shown = all ? list : list.slice(0, 3 + lead);
  const isWide = (i) => i < lead || (i === shown.length - 1 && (shown.length - lead) % 2 === 1);
  const liveCount = projects.filter((p) => p.live).length;

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="display-lg">
              All projects<span className="count">{projects.length}</span>
            </h2>
            <p className="muted mt-4 mb-0">
              Things I&apos;ve built in my own time. {liveCount} have a live demo you can try, and all of them have their code on
              GitHub{source === 'github' ? ', synced from my repositories' : ''}.
            </p>
          </div>
          <LayoutGroup id="filters">
            <div className="filter-bar" role="group" aria-label="Filter projects by stack">
              {filters.map((f) => (
                <button
                  key={f}
                  aria-pressed={filter === f}
                  className={`filter-chip ${filter === f ? 'is-active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, index) => (
              <motion.article
                key={p.name}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className={`project ${isWide(index) ? 'is-featured' : ''}`}
              >
                <a
                  href={p.live ?? p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-shot"
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                  aria-label={`${p.live ? 'Open the live demo of' : 'View the code of'} ${p.name}`}
                >
                  {p.image ? (
                    <img src={p.image} alt="" loading="lazy" width="800" height="500" />
                  ) : (
                    <span className="shot-placeholder">{p.name}</span>
                  )}
                </a>
                <div className="project-body">
                  <span className="project-meta">
                    {p.subtitle}
                    {p.isNew && <span className="new-badge">New</span>}
                  </span>
                  <h3 className="display-md">{p.name}</h3>
                  <p className="project-desc">{p.description}</p>
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                    {p.stars > 0 && (
                      <span className="tag" title={`${p.stars} GitHub stars`}>
                        <FiStar size={12} className="mr-1" aria-hidden="true" /> {p.stars}
                      </span>
                    )}
                  </div>
                  <div className="project-actions">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-sm">
                        <FiExternalLink size={14} aria-hidden="true" /> Try the demo
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm">
                      <FiGithub size={14} aria-hidden="true" /> Read the code
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {shown.length < list.length && (
          <div className="mt-8">
            <button type="button" className="btn btn-line" onClick={() => setAll(true)}>
              Show all {list.length} projects
            </button>
          </div>
        )}

        <p className="mt-10 muted">
          More on <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-link">github.com/irtaza173</a>
        </p>
      </div>
    </section>
  );
}

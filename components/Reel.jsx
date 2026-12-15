'use client';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { useProjects } from '@/context/ProjectsContext';

/** The project reel: scrolling moves a row of 3D screens past the camera (see Stage). */
export default function Reel() {
  const { projects } = useProjects();
  const list = projects.filter((p) => p.image);
  const ref = useRef(null);
  const [now, setNow] = useState(0);
  const last = list.length - 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setNow(Math.min(last, Math.max(0, Math.round(p * last)))));
  if (!list.length) return null;

  const go = (n) => {
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (Math.min(last, Math.max(0, n)) / last) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
  };
  const p = list[now];

  return (
    <section id="projects" ref={ref} className="reel" data-scene="reel" style={{ '--n': list.length }} aria-label="Project reel">
      <div className="shot">
        <div className="wide reel-head">
          <h2 className="display-lg">Projects</h2>
          <a href="#all-projects" className="reel-skip">See them all as a list</a>
        </div>
        <div className="slot" />
        <div className="wide reel-foot">
          <div className="reel-title" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={p.name} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.28 }}>
                <h3>{p.name}</h3>
                <p>{p.subtitle}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="reel-actions">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><FiExternalLink size={16} aria-hidden="true" /> Try the demo</a>}
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-line"><FiGithub size={16} aria-hidden="true" /> Code</a>
            <span className="reel-nav">
              <button type="button" onClick={() => go(now - 1)} disabled={now === 0} aria-label="Previous project"><FiArrowLeft size={20} /></button>
              <button type="button" onClick={() => go(now + 1)} disabled={now === last} aria-label="Next project"><FiArrowRight size={20} /></button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiDownload, FiLinkedin } from 'react-icons/fi';
import { personalInfo, yearsExperience } from '@/data/resume';
import { useProjects } from '@/context/ProjectsContext';

const lines = ['I build software end to end,', 'from first screen to cloud.'];

/** Opening shot. The headline sits behind the laptop, the copy in front of it. */
export default function Hero() {
  const { projects } = useProjects();
  const liveCount = projects.filter((p) => p.live).length;
  const { scrollY } = useScroll();
  const back = useTransform(scrollY, [0, 700], [0, 170]);

  return (
    <section id="top" className="hero" data-scene="hero">
      <motion.h1 className="layer-back hero-title" style={{ y: back }}>
        {lines.map((line, i) => (
          <span key={line} className="line">
            <span style={{ '--i': i }}>{line}</span>
          </span>
        ))}
      </motion.h1>

      <div className="wide hero-grid">
        <div className="hero-copy">
          <p className="hero-name">
            <img src="/profile-enhanced.webp" alt="" width="760" height="950" />
            <span>{personalInfo.name}<small>{personalInfo.title}</small></span>
          </p>
          <p className="hero-lede">
            I work across the whole product: front end, APIs, databases, cloud and DevOps, with C#, .NET Core, Node.js,
            Angular and React on AWS and Azure.
          </p>
          <div className="hero-actions">
            <a href="#start-project" className="btn btn-solid">Start a project</a>
            <a href="#projects" className="btn btn-line">See my projects</a>
          </div>
          <p className="hero-links">
            <a href="/resume" target="_blank" rel="noopener noreferrer"><FiDownload size={16} aria-hidden="true" /> Resume</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin size={16} aria-hidden="true" /> LinkedIn</a>
          </p>
        </div>

        <div className="slot">
          <p className="slot-hint">On screen: <strong data-now>{projects.find((p) => p.image)?.name}</strong></p>
          <img className="slot-fallback" src="/profile-enhanced.webp" alt="" width="760" height="950" loading="lazy" />
        </div>

        <div className="hero-side">
          <p className="status"><span className="status-dot" aria-hidden="true" />Open to remote roles and freelance projects</p>
          <dl className="facts">
            <div className="fact"><dt>Experience</dt><dd>{yearsExperience} years</dd></div>
            <div className="fact"><dt>Clients in</dt><dd>USA, Europe, Pakistan</dd></div>
            <div className="fact"><dt>Open source</dt><dd>{projects.length} projects, {liveCount} live</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

'use client';
import { motion } from 'framer-motion';
import { FiDownload, FiLinkedin, FiGithub } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';
import { useProjects } from '@/context/ProjectsContext';

const ease = [0.22, 1, 0.36, 1];
const lines = ['I build the software', 'clinics and stores', 'run on every day.'];

export default function Hero() {
  const { projects } = useProjects();
  const liveCount = projects.filter((p) => p.live).length;

  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <motion.p className="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }}>
              <span className="status-dot" aria-hidden="true" />
              Open to remote roles and freelance projects
            </motion.p>

            <h1 className="display-xl hero-title">
              {lines.map((line, i) => (
                <span key={line} className="line">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.25 + i * 0.1, duration: 0.9, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7, ease }}>
              <p className="hero-name">{personalInfo.name}, {personalInfo.title}</p>
              <p className="lede m-0">
                Patient portals, e-commerce platforms and the APIs behind them, built with C#, .NET Core, Angular and
                React, and deployed on AWS and Azure.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-solid">See my projects</a>
                <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  <FiDownload size={16} aria-hidden="true" /> Resume
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-line" aria-label="LinkedIn">
                  <FiLinkedin size={16} aria-hidden="true" /> LinkedIn
                </a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn btn-line" aria-label="GitHub">
                  <FiGithub size={16} aria-hidden="true" /> GitHub
                </a>
              </div>
            </motion.div>
          </div>

          <figure className="portrait m-0">
            <motion.div
              className="portrait-frame"
              initial={{ opacity: 0, clipPath: 'inset(12% 12% 12% 12% round 1.25rem)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 1.25rem)' }}
              transition={{ delay: 0.35, duration: 1.1, ease }}
            >
              <img
                src="/profile-enhanced.webp"
                alt="Portrait of Irtaza Nadeem"
                width="760"
                height="950"
                onError={(e) => {
                  e.currentTarget.src = '/profile.png';
                }}
              />
            </motion.div>
            <figcaption className="portrait-caption">
              <span><strong>Islamabad</strong>, Pakistan</span>
              <span>Remote for US &amp; EU teams</span>
            </figcaption>
          </figure>
        </div>

        <motion.dl className="facts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05, duration: 0.8 }}>
          <div className="fact"><dt>Experience</dt><dd>5+ years</dd></div>
          <div className="fact"><dt>Main stack</dt><dd>.NET + Angular / React</dd></div>
          <div className="fact"><dt>Open source</dt><dd>{projects.length} projects, {liveCount} live</dd></div>
          <div className="fact"><dt>Cloud</dt><dd>AWS and Azure</dd></div>
        </motion.dl>
      </div>
    </section>
  );
}

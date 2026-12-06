'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiLinkedin, FiArrowDown, FiDownload, FiArrowRight } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';
import { useProjects } from '@/context/ProjectsContext';
import ProfilePhoto from './ProfilePhoto';
import { CountUp, Magnetic, TypedRotator } from './motion';

const roles = [
  'Senior Full-Stack Developer',
  '.NET Core & C# engineer',
  'Angular & React specialist',
  'Cloud builder on AWS & Azure',
];

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { projects } = useProjects();
  const liveCount = projects.filter((p) => p.live).length;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="hero-section spotlight relative min-h-screen flex items-center pt-28 pb-20 px-6">
      <div className="hero-noise" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-spot" aria-hidden="true" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div className="order-2 lg:order-1" style={{ y: textY, opacity: fade }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="role-pill mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
            <TypedRotator phrases={roles} />
          </motion.div>

          <h1 className="heading-xl mb-4" aria-label={`Hi, I'm ${personalInfo.name}`}>
            <span className="word-mask" aria-hidden="true">
              <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ delay: 0.1, duration: 0.8, ease }}>
                Hi, I'm&nbsp;
              </motion.span>
            </span>
            <span className="inline-block" aria-hidden="true">
              {personalInfo.firstName.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block gradient-text gradient-animated"
                  initial={{ opacity: 0, y: 40, rotateX: -90, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.3 + i * 0.05, duration: 0.7, ease }}
                  whileHover={{ y: -8, transition: { type: 'spring', stiffness: 500, damping: 12 } }}
                  style={{ transformOrigin: '50% 100%' }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
            <br />
            <span className="word-mask" aria-hidden="true">
              <motion.span className="inline-block outline-text" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ delay: 0.5, duration: 0.8, ease }}>
                {personalInfo.lastName}
              </motion.span>
            </span>
            <motion.span
              className="hero-underline"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.8, ease }}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="text-lg italic mb-6"
            style={{ color: 'var(--text-muted)' }}
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6, ease }}
            className="leading-relaxed mb-8 max-w-lg text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            I design and ship scalable web applications with{' '}
            <strong style={{ color: 'var(--text)' }}>C#</strong>,{' '}
            <strong style={{ color: 'var(--text)' }}>.NET Core</strong>,{' '}
            <strong style={{ color: 'var(--text)' }}>Angular</strong>, and{' '}
            <strong style={{ color: 'var(--text)' }}>React</strong>, deployed on{' '}
            <strong style={{ color: 'var(--text)' }}>AWS</strong> and{' '}
            <strong style={{ color: 'var(--text)' }}>Azure</strong>. From healthcare portals to e-commerce platforms,
            built for performance and reliability.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.8 } } }}
            className="flex flex-wrap gap-3"
          >
            {[
              <Magnetic key="p">
                <a href="#projects" className="btn-primary btn-shine">
                  See my projects <FiArrowRight size={16} className="btn-arrow" />
                </a>
              </Magnetic>,
              <Magnetic key="r">
                <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <FiDownload size={16} /> Resume
                </a>
              </Magnetic>,
              <Magnetic key="l">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <FiLinkedin size={16} /> LinkedIn
                </a>
              </Magnetic>,
            ].map((el, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
              >
                {el}
              </motion.div>
            ))}
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="hero-stats"
          >
            <div>
              <dt className="sr-only">Experience</dt>
              <dd className="m-0"><strong><CountUp to={5} suffix="+" /></strong><span>years shipping software</span></dd>
            </div>
            <div>
              <dt className="sr-only">Projects</dt>
              <dd className="m-0"><strong><CountUp to={projects.length} /></strong><span>open-source projects</span></dd>
            </div>
            <div>
              <dt className="sr-only">Live demos</dt>
              <dd className="m-0"><strong><CountUp to={liveCount} /></strong><span>live demos</span></dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.div className="order-1 lg:order-2" style={{ y: photoY }}>
          <ProfilePhoto />
        </motion.div>
      </div>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="scroll-cue hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-label="Scroll down"
      >
        <span className="scroll-cue-mouse"><span className="scroll-cue-wheel" /></span>
        <FiArrowDown size={14} />
      </motion.a>
    </section>
  );
}

'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { personalInfo } from '@/data/resume';

export default function Footer() {
  const year = new Date().getFullYear();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const fill = useTransform(scrollYProgress, [0.1, 0.9], ['100%', '0%']);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <footer ref={ref} className="footer pt-10 pb-8 px-6 overflow-hidden" style={{ borderTop: '1px solid var(--border)' }}>
      <motion.div className="footer-word" style={{ y }} aria-hidden="true">
        <span className="footer-word-outline">{personalInfo.firstName}.</span>
        <motion.span className="footer-word-fill" style={{ clipPath: useTransform(fill, (v) => `inset(0 ${v} 0 0)`) }}>
          {personalInfo.firstName}.
        </motion.span>
      </motion.div>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
        <a href="#top" className="logo-mark font-display font-bold text-lg" style={{ color: 'var(--text)' }}>
          Irtaza<span style={{ color: 'var(--accent)' }}>.</span>
        </a>
        <nav className="flex gap-6 text-sm" style={{ color: 'var(--text-muted)' }}>
          <a href="#projects" className="link-underline">Projects</a>
          <a href="#experience" className="link-underline">Experience</a>
          <a href="#contact" className="link-underline">Contact</a>
        </nav>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          © {year} {personalInfo.firstName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

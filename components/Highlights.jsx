'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { highlights } from '@/data/resume';

const ease = [0.22, 1, 0.36, 1];
// The device screen that shows each result, in the order of `highlights`.
const scenes = ['repos', 'build', 'release', 'portal'];
const rise = { hidden: { opacity: 0, y: 34 }, shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };

/** One full-screen shot: giant figure at the back, device in the middle, copy in front. */
function Shot({ h, scene, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], i % 2 ? ['-9%', '9%'] : ['9%', '-9%']);

  return (
    <section ref={ref} className={`story story-${scene} ${i % 2 ? 'is-flipped' : ''}`} data-scene={scene} aria-labelledby={`impact-${i}`}>
      <div className="shot">
        <motion.p className={`layer-back story-figure ${h.figure.length > 7 ? 'is-long' : ''}`} style={{ x }}>{h.figure}</motion.p>
        <div className="wide story-grid">
          <div className="slot" />
          <motion.div className="story-text" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.09 }}>
            <motion.p className="story-unit" variants={rise}>{h.unit}</motion.p>
            <motion.h3 id={`impact-${i}`} variants={rise}>{h.title}</motion.h3>
            <motion.p className="story-copy" variants={rise}>{h.text}</motion.p>
            <motion.ul className="story-tags" variants={rise}>
              {h.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </motion.ul>
            {scene === 'portal' && <motion.p className="story-note" variants={rise}>Screen is an illustration, not patient data.</motion.p>}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Highlights() {
  return (
    <div id="impact" className="impact">
      <header className="wide impact-head">
        <h2 className="display-lg">Selected impact</h2>
        <p>Recent results from client and employer work, in the numbers that mattered to each team.</p>
      </header>
      {highlights.map((h, i) => (
        <Shot key={h.title} h={h} i={i} scene={scenes[i]} />
      ))}
    </div>
  );
}

'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { highlights } from '@/data/resume';

// The device screen that shows each result, in the order of `highlights`.
const scenes = ['repos', 'build', 'release', 'portal'];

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
          <div className="story-text">
            <p className="story-unit">{h.unit}</p>
            <h3 id={`impact-${i}`}>{h.title}</h3>
            <p className="story-copy">{h.text}</p>
            <ul className="story-tags">
              {h.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {scene === 'portal' && <p className="story-note">Screen is an illustration.</p>}
          </div>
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

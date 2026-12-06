'use client';
import { motion } from 'framer-motion';
import { highlights } from '@/data/resume';

export default function Highlights() {
  return (
    <section id="impact" className="section impact" aria-labelledby="impact-title">
      <div className="wrap">
        <div className="impact-head">
          <h2 id="impact-title" className="display-lg">Selected impact</h2>
          <p>Recent results from client and employer work, in the numbers that mattered to each team.</p>
        </div>
        <div className="impact-grid">
          {highlights.map((h, i) => (
            <motion.article
              key={h.title}
              className="impact-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="impact-figure">
                {h.figure}
                <span>{h.unit}</span>
              </p>
              <h3>{h.title}</h3>
              <p className="impact-text">{h.text}</p>
              <div className="impact-tags">
                {h.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

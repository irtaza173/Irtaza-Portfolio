'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NAME = 'Irtaza';
const ease = [0.76, 0, 0.24, 1];

/**
 * Short branded intro on the first visit of a session: the name rises letter
 * by letter, a counter runs to 100, then the screen opens like cinema bars. The inline script
 * in layout.jsx adds `intro-seen` to <html> on repeat visits (and for reduced
 * motion) so the overlay never flashes.
 */
export default function IntroLoader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (document.documentElement.classList.contains('intro-seen')) {
      setShow(false);
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1300);
      setCount(Math.round(100 * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = '';
      try {
        sessionStorage.setItem('intro-seen', '1');
      } catch {
        /* storage unavailable */
      }
    }, 1650);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          aria-hidden="true"
          initial="closed"
          animate="closed"
          exit="open"
        >
          <motion.i className="intro-half" variants={{ closed: { y: 0 }, open: { y: '-100%' } }} transition={{ duration: 1.1, ease }} />
          <motion.i className="intro-half is-low" variants={{ closed: { y: 0 }, open: { y: '100%' } }} transition={{ duration: 1.1, ease }} />
          <motion.div className="intro-body" variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }} transition={{ duration: 0.25 }}>
          <div className="intro-name">
            {NAME.split('').map((ch, i) => (
              <span key={i} className="word-mask">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%', rotate: 8 }}
                  animate={{ y: '0%', rotate: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
            <motion.span
              className="intro-dot"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6, type: 'spring', stiffness: 500, damping: 14 }}
            >
              .
            </motion.span>
          </div>
          <motion.p className="intro-role" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
            Full-Stack Developer
          </motion.p>
          <div className="intro-bar"><span style={{ transform: `scaleX(${count / 100})` }} /></div>
          <span className="intro-count">{String(count).padStart(3, '0')}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';
import { motion } from 'framer-motion';
import { techIcons } from './techIcons';

const ring = ['.NET Core', 'Angular', 'React.js', 'TypeScript', 'AWS', 'Azure', 'Docker', 'Next.js'];

/** Tech logos circling the profile photo; each stays upright while the ring turns. */
export default function TechOrbit() {
  return (
    <motion.div
      className="orbit"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="orbit-ring">
        {ring.map((name, i) => {
          const [Icon, color] = techIcons[name];
          const angle = (360 / ring.length) * i;
          return (
            <div key={name} className="orbit-slot" style={{ transform: `rotate(${angle}deg) translateX(var(--orbit-r)) rotate(${-angle}deg)` }}>
              <div className="orbit-icon" title={name}>
                <Icon style={{ color }} />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

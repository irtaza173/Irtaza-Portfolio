'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

/** Section heading: label slides in, then the title rises word by word. */
export function SectionHeading({ label, title, sub, center = false, className = '' }) {
  const words = title.split(' ');
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      <motion.p
        className="section-label mb-3"
        initial={{ opacity: 0, x: center ? 0 : -16, y: center ? 8 : 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        {label}
      </motion.p>
      <motion.h2
        className="heading-lg"
        aria-label={title}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } } }}
      >
        {words.map((w, i) => (
          <span key={i} className="word-mask" aria-hidden="true">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '110%' },
                show: { y: '0%', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? '\u00a0' : ''}
          </span>
        ))}
      </motion.h2>
      {sub && (
        <motion.p
          className="mt-3"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}

/** Counts from 0 up to `to` the first time it scrolls into view. */
export function CountUp({ to, suffix = '', duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(to);
  const started = useRef(false);
  useEffect(() => {
    if (!inView || started.current) return undefined;
    started.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/** Cycles through phrases with a typing / deleting effect. */
export function TypedRotator({ phrases, typeMs = 55, holdMs = 1800 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => {
      setStarted(true);
      setDeleting(true);
    }, holdMs + 600);
    return () => clearTimeout(t);
  }, [holdMs]);

  useEffect(() => {
    if (!started) return undefined;
    const full = phrases[index];
    let t;
    if (deleting) {
      if (text.length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        t = setTimeout(() => setText(text.slice(0, -1)), typeMs / 2);
      }
    } else if (text.length < full.length) {
      t = setTimeout(() => setText(full.slice(0, text.length + 1)), typeMs);
    } else {
      t = setTimeout(() => setDeleting(true), holdMs);
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, phrases, typeMs, holdMs, started]);

  return (
    <span className="typed" aria-live="off">
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true">{text}</span>
      <span className="typed-caret" aria-hidden="true" />
    </span>
  );
}

/** Element that leans slightly toward the pointer (for buttons). */
export function Magnetic({ children, strength = 0.25, className = '' }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span ref={ref} className={`inline-flex ${className}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

/** 3D tilt that follows the pointer (used on the profile photo). */
export function useTilt(max = 8) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 150, damping: 15 });
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onPointerLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };
  return { style: { rotateX, rotateY, transformPerspective: 900 }, onPointerMove, onPointerLeave };
}

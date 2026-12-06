'use client';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Dot + trailing ring cursor for mouse users. The ring grows over links and
 * buttons, and shows a label over elements with data-cursor="View".
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState({ hover: false, label: '', down: false, hidden: true });
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 32, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 420, damping: 32, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');
    let lastX = -100;
    let lastY = -100;
    const update = (t) => {
      const labelled = t?.closest('[data-cursor]');
      const interactive = t?.closest('a, button, [role="tab"], label');
      setState((s) => {
        const next = { ...s, hidden: false, hover: !!interactive, label: labelled?.getAttribute('data-cursor') ?? '' };
        return next.hover === s.hover && next.label === s.label && !s.hidden ? s : next;
      });
    };
    const move = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      x.set(lastX);
      y.set(lastY);
      update(e.target instanceof Element ? e.target : null);
    };
    // Content moves under a still mouse while scrolling, so re-check what is under it.
    const onScroll = () => {
      if (lastX < 0) return;
      update(document.elementFromPoint(lastX, lastY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const down = () => setState((s) => ({ ...s, down: true }));
    const up = () => setState((s) => ({ ...s, down: false }));
    const leave = () => setState((s) => ({ ...s, hidden: true }));
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = state.label ? 84 : state.hover ? 52 : 34;
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y, opacity: state.hidden || state.label ? 0 : 1 }} aria-hidden="true" />
      <motion.div
        className={`cursor-ring ${state.label ? 'has-label' : ''} ${state.hover ? 'is-hover' : ''}`}
        style={{ x: rx, y: ry, opacity: state.hidden ? 0 : 1 }}
        animate={{ width: size, height: size, scale: state.down ? 0.85 : 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        aria-hidden="true"
      >
        {state.label && <span>{state.label}</span>}
      </motion.div>
    </>
  );
}

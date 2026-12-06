'use client';
import { useEffect } from 'react';

/**
 * One pointer listener for the whole page: it feeds the cursor position to
 * any `.card` or `.spotlight` under the pointer (as --mx / --my CSS vars), so
 * the CSS can paint a soft glow that follows the mouse. Skipped on touch.
 */
export default function CursorGlow() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let frame = 0;
    let last = null;
    const onMove = (e) => {
      last = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = last.target instanceof Element ? last.target.closest('.card, .spotlight') : null;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${last.clientX - r.left}px`);
        el.style.setProperty('--my', `${last.clientY - r.top}px`);
        el.style.setProperty('--px', ((last.clientX - r.left) / r.width).toFixed(3));
        el.style.setProperty('--py', ((last.clientY - r.top) / r.height).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

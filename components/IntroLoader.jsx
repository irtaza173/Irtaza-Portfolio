'use client';
import { useEffect, useState } from 'react';

const NAME = 'Irtaza';

/**
 * Short branded intro on the first visit of a session: the name rises, then the
 * screen opens like cinema bars. It is pure CSS, so it plays smoothly while the
 * page is still loading, and it never blocks scrolling or clicks. The inline
 * script in layout.jsx adds `intro-seen` to <html> on repeat visits (and for
 * reduced motion) so it doesn't play again.
 */
export default function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    try {
      sessionStorage.setItem('intro-seen', '1');
    } catch {
      /* storage unavailable */
    }
    const done = setTimeout(() => setShow(false), 2000);
    return () => clearTimeout(done);
  }, []);

  if (!show) return null;
  return (
    <div className="intro" aria-hidden="true">
      <i className="intro-half" />
      <i className="intro-half is-low" />
      <div className="intro-name">
        {[...NAME, '.'].map((ch, i) => (
          <span key={i} className="word-mask">
            <span style={{ animationDelay: `${i * 35}ms` }} className={ch === '.' ? 'intro-dot' : undefined}>{ch}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

'use client';
import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experience } from '@/data/resume';
import { SectionHeading } from './motion';

const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

const splitPeriod = (period) => {
  const [from, to] = period.split(/\s*[–-]\s*/);
  return { from, to };
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const toNum = (s) => {
  if (/present/i.test(s)) return Infinity;
  const [m, y] = s.split(' ');
  return Number(y) * 12 + Math.max(0, MONTHS.indexOf(m));
};

/** The longer role this one ran inside of, if it overlapped completely (shown as a side branch). */
function parallelOf(job) {
  const { from, to } = splitPeriod(job.period);
  if (to === 'Present') return null;
  return experience.find((o) => {
    if (o === job) return false;
    const p = splitPeriod(o.period);
    return toNum(p.from) <= toNum(from) && toNum(p.to) >= toNum(to);
  });
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });

  return (
    <section id="experience" className="section section-tint">
      <div className="wrap">
        <SectionHeading
          title="Experience"
          sub="Six years of shipping production software, front end to cloud, for clients in the USA, Europe and Pakistan. Newest first."
        />

        <div ref={ref} className="graph">
        <motion.span className="graph-fill" style={{ scaleY: fill }} aria-hidden="true" />
        <ol className="m-0 p-0 list-none" aria-label="Work history">
          {experience.map((job) => {
            const { from, to } = splitPeriod(job.period);
            const head = to === 'Present';
            const parallelTo = parallelOf(job);
            return (
              <li key={`${job.company}-${job.period}`} className={`commit ${head ? 'is-head' : ''} ${parallelTo ? 'is-branch' : ''}`}>
                <div className="commit-when">
                  <strong>{to}</strong>
                  <span>since {from}</span>
                </div>
                <div className="commit-rail">
                  <span className="commit-node" aria-hidden="true">{initials(job.company)}</span>
                </div>
                <div className="commit-body">
                  <p className="commit-company m-0">
                    {job.company}
                    {head && <span className="head-ref">current</span>}
                  </p>
                  <h3 className="display-md">{job.title}</h3>
                  <p className="commit-sub m-0">
                    {job.location}
                    <span className="commit-sub-mobile"> {job.period}</span>
                  </p>
                  {parallelTo && <p className="branch-note m-0">Held alongside my role at {parallelTo.company}.</p>}
                  <ul>
                    {job.highlights.slice(0, head ? 3 : 2).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </div>
    </section>
  );
}

'use client';

/** Section header: a large title (with an optional count) and one line of context. */
export function SectionHeading({ title, count, sub, id }) {
  return (
    <header className="section-head">
      <h2 className="display-lg" id={id}>
        {title}
        {count != null && <span className="count">{count}</span>}
      </h2>
      {sub && <p>{sub}</p>}
    </header>
  );
}

'use client';
import { useState } from 'react';
import { FiCopy, FiCheck, FiMail } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';

const links = [
  { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
  { label: 'LinkedIn', value: 'irtaza-nadeem', href: personalInfo.linkedin },
  { label: 'GitHub', value: 'irtaza173', href: personalInfo.github },
  { label: 'Location', value: personalInfo.location, href: null },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" data-scene="contact">
      <div className="wrap">
        <div className="contact-head">
          <div>
            <h2 className="display-lg" style={{ color: 'inherit' }}>Let&apos;s talk.</h2>
            <p className="muted mt-4 mb-10 max-w-xl">
              The fastest way to reach me is email. Tell me what you&apos;re building and I&apos;ll reply within a day.
            </p>
          </div>
          <div className="slot" />
        </div>
        <a href={`mailto:${personalInfo.email}`} className="contact-email">{personalInfo.email}</a>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href={`mailto:${personalInfo.email}`} className="btn btn-accent">
            <FiMail size={16} aria-hidden="true" /> Write an email
          </a>
          <button type="button" className="copy-btn" onClick={copy} aria-live="polite">
            {copied ? <FiCheck size={16} aria-hidden="true" /> : <FiCopy size={16} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
        <dl className="contact-links">
          {links.map((l) => (
            <div key={l.label}>
              <dt className="muted">{l.label}</dt>
              <dd>
                {l.href ? (
                  <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{l.value}</a>
                ) : (
                  l.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

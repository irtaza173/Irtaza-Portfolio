'use client';
import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';

const needs = [
  'Code-health audit ($600)',
  'New web app or portal',
  '.NET or Angular upgrade',
  'API or integration',
  'AI feature in an existing app',
  'AWS / Azure deployment and CI/CD',
  'Monthly maintenance',
  'White-label work for my agency',
  'Something else',
];

const budgets = ['Under $1,500', '$1,500 – $5,000', '$5,000 – $15,000', 'Over $15,000', 'Not sure yet'];

/** Inquiry form that opens a pre-filled email; no data leaves the browser until the visitor sends it. */
export default function ProjectForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', need: needs[0], budget: budgets[4], details: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const subject = `Project enquiry: ${form.need}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company / website: ${form.company || '-'}`,
      `What I need: ${form.need}`,
      `Budget: ${form.budget}`,
      '',
      form.details,
    ].join('\n');
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form id="start-project" className="pform" onSubmit={submit}>
      <h3 className="display-md" style={{ fontSize: '1.4rem' }}>Start a project</h3>
      <p className="muted m-0 mt-2">Tell me a little about it. This opens an email to me with your answers filled in.</p>
      <div className="pform-grid">
        <label>Name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
        <label>Work email<input required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
        <label>Company or website<input value={form.company} onChange={set('company')} autoComplete="organization" /></label>
        <label>What do you need?
          <select value={form.need} onChange={set('need')}>
            {needs.map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <label>Rough budget
          <select value={form.budget} onChange={set('budget')}>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label className="pform-wide">Project details
          <textarea required rows={4} value={form.details} onChange={set('details')} placeholder="What are you building or fixing, and by when?" />
        </label>
      </div>
      <button type="submit" className="btn btn-solid mt-6">
        <FiSend size={16} aria-hidden="true" /> Send enquiry
      </button>
    </form>
  );
}

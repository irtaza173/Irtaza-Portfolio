'use client';
import { SectionHeading } from './motion';
import { FiLayout, FiServer, FiCloud, FiActivity, FiMail, FiMessageCircle } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';

const services = [
  {
    icon: FiLayout,
    title: 'Web apps & dashboards',
    text: 'Fast, responsive front-ends in React, Next.js or Angular: admin panels, customer portals, internal tools.',
    example: 'e.g. ShipBoard, Invoice Creator',
  },
  {
    icon: FiServer,
    title: 'APIs & integrations',
    text: 'Secure .NET APIs with clean architecture, auth and roles, plus integrations with payment, messaging and third-party systems.',
    example: 'e.g. MedSlot API, ShopFlow',
  },
  {
    icon: FiCloud,
    title: 'Cloud & DevOps',
    text: 'Deploy on AWS or Azure with Docker and CI/CD pipelines, so every change ships safely and automatically.',
    example: 'AWS Lambda, ECS, S3, GitHub Actions',
  },
  {
    icon: FiActivity,
    title: 'Clinic & healthcare software',
    text: 'Patient portals, appointment booking and queue systems built with privacy and real-world clinic workflows in mind.',
    example: 'e.g. QueueLess',
  },
];

const steps = [
  ['Free 20-min call', 'You explain the problem, I ask questions and suggest an approach.'],
  ['Clear quote', 'Scope, timeline and a fixed price or weekly rate, in writing.'],
  ['Weekly demos', 'You see working software every week on a live link, not just status updates.'],
  ['Handover', 'Source code, docs and deployment are yours. Support is available after launch.'],
];

export default function Services() {
  const subject = encodeURIComponent('Project enquiry from your portfolio');
  const body = encodeURIComponent('Hi Irtaza,\n\nI would like help with:\n\nTimeline:\nBudget (rough):\n');
  const whatsapp = `https://wa.me/${personalInfo.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hi Irtaza, I saw your portfolio and have a project in mind.')}`;

  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <SectionHeading
            title="Have a project in mind?"
            sub="I take on freelance and contract work for startups, clinics and businesses: new products, rescues of existing ones, or extra hands for your team."
          />
          <div className="flex flex-wrap gap-3 lg:mb-14">
            <a href={`mailto:${personalInfo.email}?subject=${subject}&body=${body}`} className="btn btn-solid">
              <FiMail size={16} aria-hidden="true" /> Email me about a project
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <FiMessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="svc-grid">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="svc">
                <Icon size={22} className="svc-icon" aria-hidden="true" />
                <h3 className="display-md" style={{ fontSize: '1.2rem' }}>{s.title}</h3>
                <p>{s.text}</p>
                <small>{s.example}</small>
              </div>
            );
          })}
        </div>

        <h3 className="display-md mt-16">How we&apos;d work together</h3>
        <ol className="steps" style={{ marginTop: '1.75rem' }}>
          {steps.map(([title, text]) => (
            <li key={title} className="step">
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="muted mt-8">I usually reply within 24 hours.</p>
      </div>
    </section>
  );
}

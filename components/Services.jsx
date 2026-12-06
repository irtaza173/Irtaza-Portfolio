'use client';
import { SectionHeading } from './motion';
import { motion } from 'framer-motion';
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
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <SectionHeading label="Work with me" title="Have a project in mind?" center className="mb-4" />
          <p style={{ color: 'var(--text-muted)' }}>
            I take on freelance and contract work for startups, clinics and businesses: new products, rescues of
            existing ones, or extra hands for your team.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card p-6 flex flex-col"
              >
                <div className="p-3 rounded-xl w-fit mb-4" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                  <Icon size={22} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--text)' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>{s.text}</p>
                <p className="text-xs mt-auto" style={{ color: 'var(--text-muted)' }}>{s.example}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="card p-8 md:p-10 grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
          <ol className="grid sm:grid-cols-2 gap-6 m-0 p-0 list-none">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="step-num">{i + 1}</span>
                <div>
                  <p className="font-semibold mb-1" style={{ color: 'var(--text)' }}>{title}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-3">
            <p className="font-display text-xl font-bold" style={{ color: 'var(--text)' }}>Tell me about it</p>
            <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>I usually reply within 24 hours.</p>
            <a href={`mailto:${personalInfo.email}?subject=${subject}&body=${body}`} className="btn-primary justify-center">
              <FiMail size={16} /> Email me about a project
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline justify-center">
              <FiMessageCircle size={16} /> Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

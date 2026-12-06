'use client';
import { Magnetic, SectionHeading } from './motion';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo } from '@/data/resume';

const contactItems = [
  { icon: FiMapPin, label: 'Location', value: personalInfo.location, href: null },
  { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'irtaza-nadeem', href: personalInfo.linkedin },
  { icon: FiGithub, label: 'GitHub', value: 'irtaza173', href: personalInfo.github },
];

export default function Contact() {
  return (
    <section id="contact" className="section-alt py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <SectionHeading label="Contact" title="Let's Connect" center />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            const inner = (
              <div className="card tilt p-5 flex items-center gap-4 group">
                <div
                  className="contact-icon p-3 rounded-xl transition-colors"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--text)' }}>
                    {item.value}
                  </p>
                </div>
              </div>
            );

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07, type: 'spring', stiffness: 160, damping: 16 }}
              >
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                ) : inner}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="cta-shell mt-14 max-w-4xl mx-auto"
        >
          <div className="cta-card spotlight">
            <div className="hero-spot" aria-hidden="true" />
            <p className="section-label mb-3 relative">Available for freelance &amp; remote roles</p>
            <h3 className="cta-title relative">
              Let&apos;s build something <span className="gradient-text gradient-animated">great</span> together.
            </h3>
            <div className="flex flex-wrap justify-center gap-3 mt-7 relative">
              <Magnetic>
                <a href={`mailto:${personalInfo.email}`} className="btn-primary btn-shine">
                  <FiMail size={18} /> Send me an email
                </a>
              </Magnetic>
              <Magnetic>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <FiLinkedin size={18} /> Connect on LinkedIn
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

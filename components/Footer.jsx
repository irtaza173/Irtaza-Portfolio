'use client';
import { personalInfo } from '@/data/resume';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} {personalInfo.name}</span>
        <nav aria-label="Footer">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="/resume.html" target="_blank" rel="noopener noreferrer">Resume</a>
          <a href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}

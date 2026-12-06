'use client';
import { FiArrowLeft, FiDownload, FiPrinter } from 'react-icons/fi';

export default function ResumeActions() {
  return (
    <nav className="r-actions" aria-label="Resume actions">
      <a href="/" className="r-btn r-btn-ghost"><FiArrowLeft aria-hidden="true" /> Portfolio</a>
      <div className="flex gap-2">
        <button type="button" className="r-btn r-btn-ghost" onClick={() => window.print()}>
          <FiPrinter aria-hidden="true" /> Print
        </button>
        <a href="/Irtaza-Nadeem-Resume.pdf" download className="r-btn r-btn-solid">
          <FiDownload aria-hidden="true" /> Download PDF
        </a>
      </div>
    </nav>
  );
}

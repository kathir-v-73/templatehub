import React from 'react';
import { Link } from 'react-router-dom';
import { A2Logo } from './A2Logo';

export const AppFooter: React.FC = () => {
  return (
    <footer className="border-t border-[#1B1934]/12 dark:border-[#C9C6D8]/15 bg-[#1B1934] text-[#F6F3EC] py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <div className="dark">
            <A2Logo />
          </div>
          <p className="text-sm text-[#C9C6D8] max-w-md leading-relaxed">
            Built by <strong className="text-white">Artificial Augment Technologies (A² Technologies)</strong> — 250 industry-ready website templates across 10 verticals and 50 domains with a Figma-like visual editor and standalone HTML/CSS/ZIP export.
          </p>
          <p className="font-mono text-[11px] tracking-wider uppercase text-[#C9C6D8]/80">
            UDYAM-TN-20-0255974 · www.artificialaugmenttechnologies.com
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF5F2E] mb-3">
            Platform
          </h4>
          <ul className="space-y-2 text-sm text-[#C9C6D8]">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/verticals" className="hover:text-white">All 10 Verticals</Link></li>
            <li><Link to="/editor/hospital-corporate" className="hover:text-white">Visual Editor</Link></li>
            <li><Link to="/help" className="hover:text-white">Help &amp; Guides</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF5F2E] mb-3">
            A² Contact
          </h4>
          <ul className="space-y-2 text-sm text-[#C9C6D8]">
            <li>Bengaluru (HQ) · Salem (Branch)</li>
            <li>+91 93443 52823</li>
            <li>admin@artificialaugmenttechnologies.com</li>
            <li><Link to="/about" className="hover:text-white underline">About A² Technologies</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-white/10 flex flex-wrap justify-between items-center gap-4 text-xs text-[#C9C6D8]">
        <span>© {new Date().getFullYear()} Artificial Augment Technologies (A² Technologies).</span>
        <span className="font-mono uppercase tracking-wider">A² TemplateHub · Edition Dec 2026</span>
      </div>
    </footer>
  );
};

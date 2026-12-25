import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

export const AppFooter: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2 font-display font-extrabold text-lg text-slate-900 dark:text-white">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-500 text-white flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </span>
            TemplateHub
          </Link>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 max-w-md">
            250 industry-ready website templates across 10 verticals and 50 domains—paired with a Figma-like visual editor and clean standalone HTML/CSS/ZIP export.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white mb-3">Platform</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/home" className="hover:text-brand-500">How It Works</Link></li>
            <li><Link to="/verticals" className="hover:text-brand-500">All 10 Verticals</Link></li>
            <li><Link to="/editor/hospital-corporate" className="hover:text-brand-500">Visual Editor</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white mb-3">Resources</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/about" className="hover:text-brand-500">About & Mission</Link></li>
            <li><Link to="/help" className="hover:text-brand-500">Help & Guides</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap justify-between items-center gap-4 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} TemplateHub. Built for designers & developers.</span>
        <span>Zero backend · LocalStorage persistence · Clean scoped CSS export</span>
      </div>
    </footer>
  );
};
